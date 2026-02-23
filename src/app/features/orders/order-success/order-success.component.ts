import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-success.component.html',
  styleUrls: ['./order-success.component.scss'],
})
export class OrderSuccessComponent implements OnInit {
  orderNumber: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // URL'den sipariş numarasını alacağız (örn: /order-success/12345)
    // Şimdilik rastgele bir numara gösterelim
    this.orderNumber =
      this.route.snapshot.paramMap.get('id') ||
      Math.floor(100000 + Math.random() * 900000).toString();
  }
}
