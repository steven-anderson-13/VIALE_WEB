
import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  // Mensaje de éxito
  success(title: string, message: string): void {
    Swal.fire({
      icon: 'success',
      title,
      text: message,
      confirmButtonColor: '#F58200',
      confirmButtonText: 'Aceptar'
    });
  }

  // Mensaje de error
  error(title: string, message: string): void {
    Swal.fire({
      icon: 'error',
      title,
      text: message,
      confirmButtonColor: '#F58200',
      confirmButtonText: 'Aceptar'
    });
  }

  // Mensaje de advertencia
  warning(title: string, message: string): void {
    Swal.fire({
      icon: 'warning',
      title,
      text: message,
      confirmButtonColor: '#F58200',
      confirmButtonText: 'Aceptar'
    });
  }

  // Mensaje informativo
  info(title: string, message: string): void {
    Swal.fire({
      icon: 'info',
      title,
      text: message,
      confirmButtonColor: '#F58200',
      confirmButtonText: 'Aceptar'
    });
  }

  // Confirmación de acciones
  async confirm(
    title: string,
    message: string,
    confirmText: string = 'Sí, continuar',
    cancelText: string = 'Cancelar'
  ): Promise<boolean> {

    const result = await Swal.fire({
      icon: 'question',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonColor: '#F58200',
      cancelButtonColor: '#6c757d',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      reverseButtons: true
    });

    return result.isConfirmed;
  }

  // Notificaciones Toast
  toast(
    message: string,
    icon: SweetAlertIcon = 'success'
  ): void {

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon,
      title: message,
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });

  }

}
