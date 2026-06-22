/**
 * Clase encargada de construir las respuestas del API estandar
 */

export class ResponseHelper {
    /**
    * Respuesa exiosa
    */
    static success(data: any, statusCode = 200) {
        return {
            succes: true,
            statusCode,
            data
        };
    }
    /**
     * Respuesta de error
     */
    static error(
        data:any,
        statusCode = 400
    ) {
        return {
            succes: false,
            statusCode,
            data
        };
    
}
}