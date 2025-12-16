import { NgTemplateOutlet } from '@angular/common';
import {
    Component,
    contentChild,
    Directive,
    input,
    output,
    TemplateRef,
} from '@angular/core';

@Directive({
    selector: 'ng-template [card-list-item]',
})
export class CardListItemDirective {}

@Component({
    selector: 'app-card',
    template: `
        <ng-content select="img" />
        <section>
            @for (item of list(); track item) {
                <ng-template
                    [ngTemplateOutlet]="rowTemplate()"
                    [ngTemplateOutletContext]="{ $implicit: item }" />
            }
        </section>

        <button
            class="rounded-sm border border-blue-500 bg-blue-300 p-2"
            (click)="added.emit()">
            Add
        </button>
    `,
    imports: [NgTemplateOutlet],
    host: {
        class: 'flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4',
    },
})
export class CardComponent<T> {
    readonly list = input<T[]>([]);
    readonly customClass = input('');
    readonly added = output<void>();
    readonly delete = output<number>();
    readonly rowTemplate = contentChild.required(CardListItemDirective, {
        read: TemplateRef<{ $implicit: T }>,
    });

    deleteItem(id: number): void {
        this.delete.emit(id);
    }
}
