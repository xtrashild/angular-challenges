import { NgOptimizedImage } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
} from '@angular/core';
import {
    FakeHttpService,
    randStudent,
} from '../../data-access/fake-http.service';
import { StudentStore } from '../../data-access/student.store';
import {
    CardComponent,
    CardListItemDirective,
} from '../../ui/card/card.component';
import { ListItemComponent } from '../../ui/list-item/list-item.component';

@Component({
    selector: 'app-student-card',
    template: `
        <app-card
            [list]="students()"
            (added)="addStudent()"
            (delete)="deleteStudent($event)"
            customClass="bg-light-green">
            <img
                ngSrc="assets/img/student.webp"
                width="200"
                height="200"
                priority />
            <ng-template card-list-item let-student>
                <app-list-item
                    [id]="student.id"
                    (deleteItem)="deleteStudent(student.id)">
                    <div>{{ student.firstName }} {{ student.lastName }}</div>
                </app-list-item>
            </ng-template>
        </app-card>
    `,
    styles: [
        `
            app-card {
                background-color: rgba(0, 250, 0, 0.1);
            }
        `,
    ],
    imports: [
        NgOptimizedImage,
        CardComponent,
        CardListItemDirective,
        ListItemComponent,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentCardComponent implements OnInit {
    private readonly http = inject(FakeHttpService);
    private readonly store = inject(StudentStore);

    constructor() {
        this.http.fetchStudents$.subscribe((students) => {
            this.store.addAll(students);
        });
    }
    students = this.store.students;

    ngOnInit(): void {
        this.http.fetchStudents$.subscribe((s) => this.store.addAll(s));
    }

    addStudent() {
        this.store.addOne(randStudent());
    }

    deleteStudent(id: number): void {
        this.store.deleteOne(id);
    }
}
