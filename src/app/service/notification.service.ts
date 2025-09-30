import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Notification {
  id?: number;
  title: string;
  message: string;
  plantId?: number | null;
  read?: boolean;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private ws!: WebSocket;
  private _notifications$ = new BehaviorSubject<Notification[]>([]);
  notifications$ = this._notifications$.asObservable();

  constructor(private http: HttpClient) {}

  connect(userId: number) {
    if (this.ws) this.ws.close();

    this.ws = new WebSocket(`ws://localhost:8080?userId=${userId}`);

    this.ws.onmessage = (event) => {
  const data: Notification = JSON.parse(event.data);
  const current = this._notifications$.value;
  this._notifications$.next([data, ...current]);

  // increment unread count
  this._unreadCount$.next(this._unreadCount$.value + 1);
};

  }

  fetchNotifications(userId: number, token: string) {
    return this.http.get<Notification[]>(`${environment.API_BASE_URL}/notifications/${userId}`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` }),
    });
  }

  setNotifications(notifications: Notification[]) {
    this._notifications$.next(notifications);
  }

  getUnreadCount() {
    return this._notifications$.value.length;
  }

  // notification.service.ts
clearNotifications() {
  this._notifications$.next([]); // reset
}

private _unreadCount$ = new BehaviorSubject<number>(0);
unreadCount$ = this._unreadCount$.asObservable();

setUnreadCount(count: number) {
  this._unreadCount$.next(count);
}

clearUnreadCount() {
  this._unreadCount$.next(0);
}


}
