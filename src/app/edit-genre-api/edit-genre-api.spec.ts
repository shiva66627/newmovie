import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGenreApi } from './edit-genre-api';

describe('EditGenreApi', () => {
  let component: EditGenreApi;
  let fixture: ComponentFixture<EditGenreApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGenreApi],
    }).compileComponents();

    fixture = TestBed.createComponent(EditGenreApi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
