import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1731532800000 implements MigrationInterface {
    name = 'InitialMigration1731532800000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "products" (
                "id" SERIAL NOT NULL,
                "name" character varying(100) NOT NULL,
                "description" text NOT NULL,
                "price" numeric(10,2) NOT NULL,
                "stock" integer NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_products" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "products"`);
    }
}
