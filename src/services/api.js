import TripModel from '../data/trip-model';
import {DATA} from '../data/data';
import {destinations, offers, points} from '../data/mock';

const clone = (data) => JSON.parse(JSON.stringify(data));

export default class API {
  constructor() {
    this._points = clone(points);
    this._destinations = clone(destinations);
    this._offers = clone(offers);
  }

  getTripPoints() {
    return Promise.resolve(clone(this._points));
  }

  getDestinations() {
    const data = clone(this._destinations);
    DATA.PLACES = data;
    return Promise.resolve(data);
  }

  getOffers() {
    const data = clone(this._offers);
    DATA.OFFERS = data;
    return Promise.resolve(data);
  }

  createTripPoint(data) {
    const point = this._withDestination(data);
    point.id = String(Date.now());
    this._points.push(point);
    return Promise.resolve(clone(point));
  }

  updateTripPoint({id, data}) {
    const index = this._points.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return Promise.reject(new Error(`Point not found`));
    }

    const point = this._withDestination(data);
    point.id = this._points[index].id;
    this._points[index] = point;

    return Promise.resolve(TripModel.parseTrip(clone(point)));
  }

  deleteTripPoint({id}) {
    const index = this._points.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return Promise.reject(new Error(`Point not found`));
    }

    this._points.splice(index, 1);
    return Promise.resolve();
  }

  syncPoints() {
    return Promise.resolve();
  }

  _withDestination(data) {
    const point = clone(data);
    const place = this._destinations.find((item) => item.name === point.destination.name);

    if (place) {
      point.destination = clone(place);
    }

    return point;
  }
}
