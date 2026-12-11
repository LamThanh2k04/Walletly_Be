export const successResponse = (data: object, message: string = 'Thành công', statusCode: number = 200) => {
    return {
        statusCode,
        message,
        data
    }
}