# ACK — Sitio Web Corporativo

Sitio web estático de presentación para **ACK Fabricación y Construcción S.A.C.**, optimizado para **GitHub Pages** con dos divisiones separadas:

- `index.html` — Página principal con selector dual de divisiones, Quiénes Somos, Clientes por división y Cotizador Interactivo.
- `logistica.html` — **División Logística & Transporte MATPEL** (recojo, embalaje, habilitación MTC, GPS, plan de contingencia, proceso interactivo y cliente destacado Qroma).
- `fabricacion.html` — **División Fabricación y Suministro Metalmecánico** (planta, espesadores, misceláneos de planta, ingeniería, mantenimiento/END y clientes mineros).

## Despliegue en GitHub Pages + Dominio (`www.ackperu.com`)

1. Sube esta carpeta a un repositorio público en GitHub (por ejemplo `ack-web`).
2. El archivo `CNAME` ya está creado en la raíz con `www.ackperu.com`.
3. En GitHub ve a **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - **Custom domain:** verifica que figure `www.ackperu.com` y, cuando valide el DNS, activa **Enforce HTTPS**.
4. En el panel DNS donde compraste `ackperu.com`, configura:
   - 4 registros **A** para el dominio raíz (`@`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - 1 registro **CNAME** para `www` apuntando a `<tu-usuario-github>.github.io`.
