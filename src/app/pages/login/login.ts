import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService  } from '../../core/services/auth';
import { AlertService } from '../../core/services/alert';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  usuario: string = '';
  password: string = '';

  mostrarPassword: boolean = false;
  cargando: boolean = false;

  constructor(
    private authService: AuthService,
    private alertService: AlertService
  ) {}

  iniciarSesion(): void {

    if (!this.usuario.trim() || !this.password) {
      this.alertService.warning(
        'Campos obligatorios',
        'Ingresa tu usuario y contraseña.'
      );
      return;
    }

    this.cargando = true;

    this.authService.login({usuario: this.usuario.trim(), password: this.password
    }).subscribe({
      next: (response) => {

        this.cargando = false;

        if (response.success) {
          this.alertService.success('Bienvenido', response.mensaje);

          console.log('Autenticación exitosa');

        } else {
          this.alertService.warning('Acceso denegado', response.mensaje);
        }
      },

      error: (error) => {

        this.cargando = false;

        const mensaje = error.error?.mensaje
          || 'No fue posible conectar con el servidor.';

        this.alertService.error('Error de autenticación', mensaje);

        console.error('Error login:', error);
      }
    });   

    // Por ahora solamente verificamos la interfaz.
    // Posteriormente conectaremos este método con AuthService
    // y el endpoint POST /api/Auth/login.

    //console.log('Usuario ingresado:', this.usuario);

    //alert('Interfaz de inicio de sesión funcionando correctamente.');

  }

}
