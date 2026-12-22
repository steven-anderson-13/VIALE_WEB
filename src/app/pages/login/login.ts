import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  iniciarSesion(): void {

    if (!this.usuario.trim() || !this.password) {
      return;
    }

    // Por ahora solamente verificamos la interfaz.
    // Posteriormente conectaremos este método con AuthService
    // y el endpoint POST /api/Auth/login.

    console.log('Usuario ingresado:', this.usuario);

    alert('Interfaz de inicio de sesión funcionando correctamente.');

  }

}
