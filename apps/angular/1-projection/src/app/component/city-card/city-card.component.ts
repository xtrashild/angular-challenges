import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CityStore } from '../../data-access/city.store';
import {
    FakeHttpService,
    randomCity,
} from '../../data-access/fake-http.service';
import {
    CardComponent,
    CardListItemDirective,
} from '../../ui/card/card.component';
import { ListItemComponent } from '../../ui/list-item/list-item.component';

@Component({
    selector: 'app-city-card',
    template: `
        <app-card
            [list]="cities()"
            (added)="addCity()"
            (delete)="deleteCity($event)"
            customClass="bg-light-blue">
            <img
                ngSrc="assets/img/city.png"
                width="200"
                height="200"
                priority />
            <ng-template card-list-item let-city>
                <app-list-item
                    [id]="city.id"
                    (deleteItem)="deleteCity(city.id)">
                    <div>{{ city.name }}, {{ city.country }}</div>
                </app-list-item>
            </ng-template>
        </app-card>
    `,
    styles: [
        `
            app-card {
                background-color: rgba(0, 0, 250, 0.1);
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
export class CityCardComponent {
    private readonly http = inject(FakeHttpService);
    private readonly store = inject(CityStore);

    constructor() {
        this.http.fetchCities$.subscribe((cities) => {
            this.store.addAll(cities);
        });
    }
    cities = this.store.cities;

    addCity() {
        this.store.addOne(randomCity());
    }

    deleteCity(id: number): void {
        this.store.deleteOne(id);
    }
}
