import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMovie } from './view-movie';

describe('ViewMovie', () => {
  let component: ViewMovie;
  let fixture: ComponentFixture<ViewMovie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewMovie],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewMovie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
