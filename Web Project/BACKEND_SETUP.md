# CampusMart PHP backend (XAMPP)

1. Copy this project folder into `xampp/htdocs/` (for example: `xampp/htdocs/Web Project`).
2. Start **Apache** from XAMPP Control Panel.
3. Open:
   - `http://localhost/Web%20Project/index.html`
4. API endpoints used by frontend:
   - `api/login.php`
   - `api/products.php`
   - `api/delete-product.php`

Notes:
- Product data is saved in `api/data/products.json`.
- If PHP backend is unavailable, frontend still falls back to localStorage behavior.
