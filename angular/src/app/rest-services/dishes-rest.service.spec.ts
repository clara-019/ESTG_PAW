import { TestBed } from '@angular/core/testing';

import { DishesRestService } from './dishes-rest.service';

describe('DishesRestService', () => {
  let service: DishesRestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DishesRestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
