import { ComponentFixture, TestBed } from '@angular/core/testing';

import { databinding} from './databinding';

describe('Databinding', () => {
  let component: databinding;
  let fixture: ComponentFixture<databinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [databinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(databinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
