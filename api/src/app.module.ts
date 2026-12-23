import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsModule } from './tickets/tickets.module';

@Module({
  imports: [
    // --- Database: SQLite file, zero setup. Already wired for you. ---
    // synchronize: true auto-creates tables from your entities (fine for this exercise;
    // you would use migrations in a real project).
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'data.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TicketsModule,
  ],
})
export class AppModule {}
