import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, finalize } from 'rxjs';
import { GraphqlService } from '../../core/graphql/graphql.service';
import { ConfirmDialogComponent } from '../../shared/ui/confirm-dialog/confirm-dialog.component';

type Kind = 'NOTE' | 'TODO';
type StickyNote = { id: string; kind: Kind; text: string; done: boolean };
const fields = 'id kind text done';

@Component({
  selector: 'cis-sticky-notes',
  standalone: true,
  imports: [FormsModule, ConfirmDialogComponent],
  templateUrl: './sticky-notes.component.html',
  styleUrl: './sticky-notes.component.scss'
})
export class StickyNotesComponent {
  private readonly gql = inject(GraphqlService);
  private readonly destroy = inject(DestroyRef);
  readonly notes = signal<StickyNote[] | null>(null);
  readonly busy = signal(false);
  readonly pendingDelete = signal<StickyNote | null>(null);
  readonly error = signal('');
  readonly draft = signal<{id?: string; kind: Kind; text: string} | null>(null);

  load() {
    if (this.notes() !== null || this.busy()) return;
    this.run(this.gql.request<{myStickyNotes: StickyNote[]}>(`{myStickyNotes{${fields}}}`),
      r => this.notes.set(r.myStickyNotes));
  }

  save() {
    const draft = this.draft();
    if (!draft || !draft.text.trim()) return;
    const edit = !!draft.id;
    const request = edit
      ? `mutation($id:ID!,$text:String!){note:editStickyNote(id:$id,text:$text){${fields}}}`
      : `mutation($kind:StickyNoteKind!,$text:String!){note:addStickyNote(kind:$kind,text:$text){${fields}}}`;
    this.run(this.gql.request<{note: StickyNote}>(request, edit
      ? {id:draft.id, text:draft.text} : {kind:draft.kind, text:draft.text}), r => {
      this.notes.update(list => edit ? list!.map(n => n.id === r.note.id ? r.note : n) : [r.note, ...list!]);
      this.draft.set(null);
    });
  }

  toggle(n: StickyNote) {
    this.run(this.gql.request<{setStickyTaskDone: StickyNote}>(
      `mutation($id:ID!,$done:Boolean!){setStickyTaskDone(id:$id,done:$done){${fields}}}`, {id:n.id, done:!n.done}
    ), r => this.notes.update(list => list!.map(item => item.id === n.id ? r.setStickyTaskDone : item)));
  }

  confirmDelete() {
    const n = this.pendingDelete();
    if (!n || this.busy()) return;
    this.pendingDelete.set(null);
    this.run(this.gql.request(`mutation($id:ID!){deleteStickyNote(id:$id)}`, {id:n.id}),
      () => this.notes.update(list => list!.filter(item => item.id !== n.id)));
  }

  private run<T>(request: Observable<T>, next: (result: T) => void) {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    request.pipe(takeUntilDestroyed(this.destroy), finalize(() => this.busy.set(false)))
      .subscribe({next, error:e => this.error.set(e.message || 'Unable to load or save notes.')});
  }
}
