import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteGenre } from './delete-genre';

describe('DeleteGenre', () => {
  let component: DeleteGenre;
  let fixture: ComponentFixture<DeleteGenre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteGenre],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteGenre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
