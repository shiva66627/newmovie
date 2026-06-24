import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewGenreApi } from './view-genre-api';

describe('ViewGenreApi', () => {
  let component: ViewGenreApi;
  let fixture: ComponentFixture<ViewGenreApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewGenreApi],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewGenreApi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
