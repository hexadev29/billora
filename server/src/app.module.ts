import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { JwtModule } from './jwt/jwt.module';
import { StoresModule } from './stores/stores.module';
import { UserModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { InvoicesModule } from './invoices/invoices.module';
import { PurchaseOrdersModule } from './purchase-orders/purchase-orders.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ReportsModule } from './reports/reports.module';
import { StockLedgerModule } from './stock-ledger/stock-ledger.module';
import { SettingsModule } from './settings/settings.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    PrismaModule,
    JwtModule,
    StoresModule,
    UserModule,
    ProductsModule,
    InvoicesModule,
    PurchaseOrdersModule,
    DashboardModule,
    ReportsModule,
    StockLedgerModule,
    SettingsModule,
    // ThrottlerModule.forRoot({
    //   throttlers: [
    //     {
    //       ttl: 60,
    //       limit: 5
    //     }
    //   ]
    // }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
