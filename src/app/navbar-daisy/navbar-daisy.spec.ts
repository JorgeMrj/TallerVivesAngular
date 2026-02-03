import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarDaisy } from './navbar-daisy';

describe('NavbarDaisy', () => {
  let component: NavbarDaisy;
  let fixture: ComponentFixture<NavbarDaisy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarDaisy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarDaisy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
