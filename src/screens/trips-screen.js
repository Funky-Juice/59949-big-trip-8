import TripDayView from '../view/trip-day-view';
import TripPointView from '../view/trip-point-view';
import TripPointEditView from '../view/trip-point-edit-view';
import TripPointCreateView from '../view/trip-point-create-view';
import FilterView from '../view/filter-view';
import SortingView from '../view/sorting-view';
import {filterPoints, groupPointsByDay, sortPoints} from '../utils';
import {fetchTripPoints, provider} from '../main';
import {calcTotalPrice} from '../utils';
import {DATA} from '../data/data';
import emitter from '../services/emitter';


const filtersContainer = document.querySelector(`.trip-filter`);
const sortingsContainer = document.querySelector(`.trip-sorting`);
const tripPointsContainer = document.querySelector(`.trip-points`);
const tripTotalCostContainer = document.querySelector(`.trip__total-cost`);
const tripPointCreate = new TripPointCreateView();
const tripPointBindings = [];

const unrenderTripPointCreate = () => {
  if (tripPointCreate.element) {
    tripPointCreate.unrender();
  }
};

const unrenderTripPointEdits = () => {
  tripPointBindings.forEach(({tripPointEdit}) => {
    if (tripPointEdit.element) {
      tripPointEdit.unrender();
    }
  });
};

const closeTripPointEdits = () => {
  tripPointBindings.forEach(({tripPoint, tripPointEdit, container}) => {
    if (tripPointEdit.element) {
      tripPoint.render();
      container.replaceChild(tripPoint.element, tripPointEdit.element);
      tripPointEdit.resetData();
      tripPointEdit.unrender();
    }
  });
};

const resetTripPointBindings = () => {
  unrenderTripPointEdits();
  unrenderTripPointCreate();
  tripPointBindings.length = 0;
};

emitter.on(`tripPointCreateUnrender`, unrenderTripPointCreate);
emitter.on(`closeTripPointCreate`, unrenderTripPointCreate);
emitter.on(`tripPointEditUnrender`, unrenderTripPointEdits);
emitter.on(`closeTripPointEdit`, closeTripPointEdits);


export const renderTripPoints = (points, container, day, keepBindings) => {
  if (!keepBindings) {
    resetTripPointBindings();
  }

  container.innerHTML = ``;
  calcTotalPrice(tripTotalCostContainer, DATA.POINTS);

  points.forEach((point) => {
    const tripPoint = new TripPointView(point);
    const tripPointEdit = new TripPointEditView(point);

    container.appendChild(tripPoint.render());
    tripPointBindings.push({tripPoint, tripPointEdit, container});

    tripPoint.onClick = () => {
      emitter.emit(`closeTripPointEdit`);
      emitter.emit(`closeTripPointCreate`);
      tripPointEdit.render();
      container.replaceChild(tripPointEdit.element, tripPoint.element);
      tripPoint.unrender();
    };

    tripPointEdit.onSubmit = (newObject) => {
      point.type = newObject.type;
      point.title = newObject.title;
      point.dateFrom = newObject.dateFrom;
      point.dateTo = newObject.dateTo;
      point.duration = newObject.duration;
      point.price = newObject.price;
      point.isFavorite = newObject.isFavorite;
      point.offers = newObject.offers;
      point.activeOffers = newObject.activeOffers;

      tripPointEdit.block(`save`);
      tripPointEdit.showBorder();

      provider.updateTripPoint({id: point.id, data: point.toRAW()})
        .then((newPoint) => {
          if (newPoint.tripDay !== day.date) {
            fetchTripPoints()
              .then((data) => (DATA.POINTS = data[0]))
              .then((data) => groupPointsByDay(data))
              // eslint-disable-next-line no-use-before-define
              .then((data) => renderTripDays(data));
          } else {
            tripPointEdit.unblock();
            tripPoint.update(newPoint);
            tripPoint.render();
            container.replaceChild(tripPoint.element, tripPointEdit.element);
            tripPointEdit.unrender();
            calcTotalPrice(tripTotalCostContainer, DATA.POINTS);
          }
        })
        .catch(() => {
          tripPointEdit.shake();
          tripPointEdit.unblock();
          tripPointEdit.showBorder(true);
        });
    };

    tripPointEdit.onDelete = (id) => {
      tripPointEdit.block();
      tripPointEdit.showBorder();

      provider.deleteTripPoint(id)
        .then(() => {
          fetchTripPoints()
            .then((data) => (DATA.POINTS = data[0]))
            .then((data) => groupPointsByDay(data))
            // eslint-disable-next-line no-use-before-define
            .then((data) => renderTripDays(data));
        })
        .catch(() => {
          tripPointEdit.shake();
          tripPointEdit.unblock();
          tripPointEdit.showBorder(true);
        });
    };

    tripPointEdit.onClose = () => {
      tripPoint.render();
      container.replaceChild(tripPoint.element, tripPointEdit.element);
      tripPointEdit.resetData();
      tripPointEdit.unrender();
    };
  });
};


export const renderTripDays = (data) => {
  resetTripPointBindings();
  tripPointsContainer.innerHTML = ``;

  data.forEach((item) => {
    const tripDay = new TripDayView(item.day);
    const dayElem = tripDay.render();

    const dayPointsContainer = dayElem.querySelector(`.trip-day__items`);

    renderTripPoints(item.points, dayPointsContainer, item.day, true);

    tripPointsContainer.appendChild(dayElem);
  });
};


export const renderFilters = (filters) => {
  filtersContainer.innerHTML = ``;

  filters.forEach((filter) => {
    const filterComponent = new FilterView(filter);
    filtersContainer.appendChild(filterComponent.render());

    filterComponent.onFilter = () => {
      const filteredPoints = filterPoints(DATA.POINTS, filterComponent.name);
      const filteredDays = groupPointsByDay(filteredPoints);
      renderTripDays(filteredDays);
    };
  });
};


export const renderSortings = (sortings) => {
  sortingsContainer.innerHTML = ``;

  sortings.forEach((sorting) => {
    const sortingComponent = new SortingView(sorting);
    sortingsContainer.appendChild(sortingComponent.render());

    sortingComponent.onSort = () => {
      if (sortingComponent.name === `event`) {
        const sortedDays = groupPointsByDay(DATA.POINTS);
        renderTripDays(sortedDays);
      } else {
        const sortedPoints = sortPoints(DATA.POINTS, sortingComponent.name);
        renderTripPoints(sortedPoints, tripPointsContainer);
      }
    };
  });
};


export const renderCreateTripPoint = () => {
  tripPointsContainer.insertBefore(tripPointCreate.render(), tripPointsContainer.firstChild);
};

tripPointCreate.onClose = () => {
  tripPointCreate.unrender();
};

tripPointCreate.onSubmit = (newObject) => {

  tripPointCreate.block();
  tripPointCreate.showBorder();

  const toRAW = (data) => ({
    'type': data.type,
    'offers': data.offers,
    'base_price': data.price,
    'date_from': data.dateFrom,
    'date_to': data.dateTo,
    'is_favorite': data.isFavorite,
    'destination': {
      'name': data.title,
    },
  });

  provider.createTripPoint(toRAW(newObject))
    .then(() => {
      fetchTripPoints()
        .then((data) => (DATA.POINTS = data[0]))
        .then(() => {
          tripPointCreate.unblock();
          tripPointCreate.unrender();

          const sortType = document.querySelector(`input[name=trip-sorting]:checked`);

          if (sortType.value === `event`) {
            const sortedDays = groupPointsByDay(DATA.POINTS);
            renderTripDays(sortedDays);
          } else {
            const sortedPoints = sortPoints(DATA.POINTS, sortType.value);
            renderTripPoints(sortedPoints, tripPointsContainer);
          }
        });
    });
};
