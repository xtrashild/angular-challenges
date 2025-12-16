import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
    FakeHttpService,
    randTeacher,
} from '../../data-access/fake-http.service';
import { TeacherStore } from '../../data-access/teacher.store';
import {
    CardComponent,
    CardListItemDirective,
} from '../../ui/card/card.component';
import { ListItemComponent } from '../../ui/list-item/list-item.component';

@Component({
    selector: 'app-teacher-card',
    template: `
        <app-card
            [list]="teachers()"
            (added)="addTeacher()"
            customClass="bg-light-red">
            <img
                ngSrc="assets/img/teacher.png"
                width="200"
                height="200"
                priority />
            <ng-template card-list-item let-teacher>
                <app-list-item
                    [id]="teacher.id"
                    (deleteItem)="deleteTeacher(teacher.id)">
                    <div>{{ teacher.firstName }} {{ teacher.lastName }}</div>
                </app-list-item>
            </ng-template>
        </app-card>
    `,
    styles: [
        `
            app-card {
                background-color: rgba(250, 0, 0, 0.1);
            }
        `,
    ],
    imports: [
        CardListItemDirective,
        NgOptimizedImage,
        CardComponent,
        ListItemComponent,
    ],
})
export class TeacherCardComponent {
    private readonly http = inject(FakeHttpService);
    private readonly store = inject(TeacherStore);

    constructor() {
        this.http.fetchTeachers$.subscribe((teachers) => {
            this.store.addAll(teachers);
        });
    }
    teachers = this.store.teachers;

    addTeacher(): void {
        this.store.addOne(randTeacher());
    }

    deleteTeacher(id: number): void {
        this.store.deleteOne(id);
    }
}
