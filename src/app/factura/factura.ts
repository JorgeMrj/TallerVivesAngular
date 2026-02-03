import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FacturaService, LineaFactura, DatosFactura } from '../services/factura.service';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './factura.html',
  styleUrls: ['./factura.css'],
})
export class FacturaComponent implements OnInit {
  facturaForm!: FormGroup;
  lineaForm!: FormGroup;
  lineasFactura: LineaFactura[] = [];
  captchaResolved = false;
  captchaValue = '';
  captchaUserInput = '';

  // Totales por tipo de IVA
  base4 = 0;
  iva4 = 0;
  base10 = 0;
  iva10 = 0;
  base21 = 0;
  iva21 = 0;
  totalFactura = 0;

  constructor(
    private fb: FormBuilder,
    private facturaService: FacturaService,
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.generateCaptcha();
  }

  initializeForms(): void {
    this.facturaForm = this.fb.group({
      numFactura: ['', [Validators.required, Validators.pattern(/^[A-Z0-9-]+$/)]],
      fecha: [new Date().toISOString().split('T')[0], Validators.required],
      nif: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]{9}$/)]],
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      direccion: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
      cp: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
      ciudad: ['', [Validators.required, Validators.minLength(2)]],
      provincia: ['', [Validators.required, Validators.minLength(2)]],
      captcha: ['', Validators.required],
    });

    this.lineaForm = this.fb.group({
      cantidad: [1, [Validators.required, Validators.min(1)]],
      descripcion: ['', [Validators.required, Validators.minLength(3)]],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
      iva: [21, [Validators.required]],
    });
  }

  generateCaptcha(): void {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    this.captchaValue = `${num1} + ${num2}`;
    this.captchaUserInput = String(num1 + num2);
    this.captchaResolved = false;
  }

  agregarLinea(): void {
    if (this.lineaForm.valid) {
      const cantidad = this.lineaForm.value.cantidad;
      const precioUnitario = this.lineaForm.value.precioUnitario;
      const iva = this.lineaForm.value.iva;

      const subtotal = cantidad * precioUnitario;
      const totalConIva = subtotal + subtotal * (iva / 100);

      const nuevaLinea: LineaFactura = {
        linea: this.lineasFactura.length + 1,
        cantidad,
        descripcion: this.lineaForm.value.descripcion,
        precioUnitario,
        iva,
        subtotal,
        totalConIva,
      };

      this.lineasFactura.push(nuevaLinea);
      this.calcularTotales();
      this.lineaForm.reset({
        cantidad: 1,
        descripcion: '',
        precioUnitario: 0,
        iva: 21,
      });
    }
  }

  eliminarLinea(index: number): void {
    this.lineasFactura.splice(index, 1);
    // Renumerar líneas
    this.lineasFactura.forEach((linea, idx) => {
      linea.linea = idx + 1;
    });
    this.calcularTotales();
  }

  calcularTotales(): void {
    this.base4 = 0;
    this.iva4 = 0;
    this.base10 = 0;
    this.iva10 = 0;
    this.base21 = 0;
    this.iva21 = 0;

    this.lineasFactura.forEach((linea) => {
      switch (linea.iva) {
        case 4:
          this.base4 += linea.subtotal;
          this.iva4 += linea.subtotal * 0.04;
          break;
        case 10:
          this.base10 += linea.subtotal;
          this.iva10 += linea.subtotal * 0.1;
          break;
        case 21:
          this.base21 += linea.subtotal;
          this.iva21 += linea.subtotal * 0.21;
          break;
      }
    });

    this.totalFactura =
      this.base4 + this.iva4 + this.base10 + this.iva10 + this.base21 + this.iva21;
  }

  verificarCaptcha(): void {
    const resultado = parseInt(this.captchaUserInput);
    this.captchaResolved = parseInt(this.facturaForm.value.captcha) === resultado;
  }

  onSubmit(): void {
    this.verificarCaptcha();

    if (this.facturaForm.valid && this.captchaResolved && this.lineasFactura.length > 0) {
      const datosFactura: DatosFactura = {
        ...this.facturaForm.value,
        lineas: this.lineasFactura,
        base4: this.base4,
        iva4: this.iva4,
        base10: this.base10,
        iva10: this.iva10,
        base21: this.base21,
        iva21: this.iva21,
        totalFactura: this.totalFactura,
      };

      // Guardar en localStorage (simulación de guardado)
      const facturas = JSON.parse(localStorage.getItem('facturas') || '[]');
      facturas.push(datosFactura);
      localStorage.setItem('facturas', JSON.stringify(facturas));

      // Lanzar confeti inmediatamente
      this.lanzarConfeti();
      this.lanzarFuegosArtificiales();

      // Mostrar mensaje de éxito
      setTimeout(() => {
        alert('🎉 ¡Factura guardada correctamente! 💝✨');
        this.resetearFormulario();
      }, 1500);

      // Intentar guardar en el servidor (opcional)
      this.facturaService.grabarFactura(datosFactura).subscribe({
        next: (response) => {
          console.log('Factura también guardada en servidor:', response);
        },
        error: (error) => {
          console.log('Servidor no disponible, factura guardada localmente');
        },
      });
    } else {
      if (!this.captchaResolved) {
        alert('⚠️ Por favor, resuelve el captcha correctamente');
      } else if (this.lineasFactura.length === 0) {
        alert('⚠️ Debe agregar al menos una línea a la factura');
      } else {
        alert('⚠️ Por favor, completa todos los campos obligatorios');
        this.marcarCamposComoTocados();
      }
    }
  }

  marcarCamposComoTocados(): void {
    Object.keys(this.facturaForm.controls).forEach((key) => {
      this.facturaForm.get(key)?.markAsTouched();
    });
  }

  lanzarConfeti(): void {
    const duracion = 3000;
    const finalizacion = Date.now() + duracion;

    // Crear el emoji del cigarro como shape personalizado
    const cigarroShape = confetti.shapeFromText({ text: '🚬', scalar: 4 });

    const interval = setInterval(() => {
      const timeLeft = finalizacion - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      // Cigarros desde la izquierda
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        shapes: [cigarroShape],
        ticks: 200,
        gravity: 1,
        scalar: 4,
      });

      // Cigarros desde la derecha
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        shapes: [cigarroShape],
        ticks: 200,
        gravity: 1,
        scalar: 4,
      });

      // Cigarros desde el centro superior
      confetti({
        particleCount: 7,
        angle: 90,
        spread: 100,
        origin: { x: 0.5, y: 0.3 },
        shapes: [cigarroShape],
        scalar: 4,
        ticks: 250,
      });
    }, 50);

    // Explosión inicial masiva
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 180,
        origin: { y: 0.6 },
        shapes: [cigarroShape],
        scalar: 4,
        ticks: 300,
        gravity: 1.2,
      });
    }, 100);

    // Explosión final
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { y: 0.4 },
        shapes: [cigarroShape],
        scalar: 4,
        ticks: 200,
      });
    }, 2500);
  }

  lanzarFuegosArtificiales(): void {
    const duracion = 2500;
    const coloresRositas = ['#ec4899', '#f472b6', '#fb7185', '#fda4af', '#fbcfe8'];

    // Fuego artificial 1 - izquierda
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0.2, y: 0.5 },
        colors: coloresRositas,
        startVelocity: 45,
        decay: 0.9,
        ticks: 150,
      });
    }, 300);

    // Fuego artificial 2 - centro
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 90,
        spread: 70,
        origin: { x: 0.5, y: 0.4 },
        colors: coloresRositas,
        startVelocity: 50,
        decay: 0.9,
        ticks: 180,
      });
    }, 600);

    // Fuego artificial 3 - derecha
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 0.8, y: 0.5 },
        colors: coloresRositas,
        startVelocity: 45,
        decay: 0.9,
        ticks: 150,
      });
    }, 900);

    // Lluvia de estrellas rositas
    setTimeout(() => {
      const count = 100;
      const defaults = {
        origin: { y: 0.2 },
        colors: coloresRositas,
        ticks: 200,
        gravity: 0.8,
        scalar: 4,
      };

      function fire(particleRatio: number, opts: any) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }, 1200);
  }

  resetearFormulario(): void {
    this.facturaForm.reset({
      fecha: new Date().toISOString().split('T')[0],
    });
    this.lineaForm.reset({
      cantidad: 1,
      descripcion: '',
      precioUnitario: 0,
      iva: 21,
    });
    this.lineasFactura = [];
    this.calcularTotales();
    this.generateCaptcha();
  }

  // Métodos de ayuda para mostrar errores
  getErrorMessage(field: string, form: FormGroup = this.facturaForm): string {
    const control = form.get(field);
    if (control?.hasError('required')) return 'Este campo es obligatorio';
    if (control?.hasError('email')) return 'Email inválido';
    if (control?.hasError('pattern')) return 'Formato inválido';
    if (control?.hasError('minlength'))
      return `Mínimo ${control.errors?.['minlength'].requiredLength} caracteres`;
    if (control?.hasError('min')) return 'Valor muy pequeño';
    return '';
  }

  isFieldInvalid(field: string, form: FormGroup = this.facturaForm): boolean {
    const control = form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
