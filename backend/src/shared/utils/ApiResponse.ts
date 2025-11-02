export class ApiResponse {
  static success(res: any, message: string, data: any = {}, status = 200) {
    return res.status(status).json({
      success: true,
      message,
      data,
    });
  }

  static error(res: any, message: string, status = 400, data: any = {}) {
    return res.status(status).json({
      success: false,
      message,
      data,
    });
  }
}
