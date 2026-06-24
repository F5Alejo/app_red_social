import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Reaccion, ReaccionSchema } from './schemas/reacciones.schema';
import { ReaccionesController } from './reacciones.controller';
import { ReaccionesService } from './reacciones.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Reaccion.name, schema: ReaccionSchema },
        ]),
    ],
    controllers: [ReaccionesController],
    providers: [ReaccionesService],
    exports: [ReaccionesService],
})
export class ReaccionesModule {}
