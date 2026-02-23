import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss'],
})
export class OrderListComponent {
  // Backend bağlanana kadar fake data
  orders = signal([
    {
      id: 12345,
      date: new Date(),
      status: 'Hazırlanıyor',
      total: 1250.9,
      itemCount: 3,
      items: [
        {
          name: 'Kablosuz Kulaklık',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
        },
        {
          name: 'Akıllı Saat',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100',
        },
      ],
    },
    {
      id: 12340,
      date: new Date(Date.now() - 86400000 * 5), // 5 gün önce
      status: 'Teslim Edildi',
      total: 450.0,
      itemCount: 1,
      items: [
        {
          name: 'Spor Çantası',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100',
        },
      ],
    },
  ]);

  getStatusColor(status: string): string {
    switch (status) {
      case 'Hazırlanıyor':
        return 'bg-yellow-100 text-yellow-800';
      case 'Kargoda':
        return 'bg-blue-100 text-blue-800';
      case 'Teslim Edildi':
        return 'bg-green-100 text-green-800';
      case 'İptal':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
