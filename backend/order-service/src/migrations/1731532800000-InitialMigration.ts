import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1731532800000 implements MigrationInterface {
    name = 'InitialMigration1731532800000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "orders" (
                "id" SERIAL NOT NULL,
                "productId" integer NOT NULL,
                "quantity" integer NOT NULL,
                "totalPrice" numeric(10,2) NOT NULL,
                "status" character varying NOT NULL DEFAULT 'PENDING',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_orders" PRIMARY KEY ("id")
            )
        `);
        
        await queryRunner.query(`
            CREATE INDEX "IDX_orders_productId" ON "orders" ("productId")
        `);
        
        await queryRunner.query(`
            CREATE INDEX "IDX_orders_status" ON "orders" ("status")
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_orders_status"`);
        await queryRunner.query(`DROP INDEX "IDX_orders_productId"`);
        await queryRunner.query(`DROP TABLE "orders"`);
    }
}
