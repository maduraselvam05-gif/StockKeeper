/* ==========================================================================
   Seed Data: 5 Suppliers, 40 Stationery Items (6 Categories), Initial Movements
   All data is served through the mock API layer in js/api.js.
   ========================================================================== */

(function () {
  "use strict";

  const CATEGORIES = [
    "Notebooks & Paper Products",
    "Pens",
    "Pencils & Erasers",
    "Art & Craft Supplies",
    "Office Supplies",
    "School & General Supplies"
  ];

  const SUPPLIERS = [
    {
      id: "SUP-01",
      code: "ASM",
      name: "Annachi Stationery Mart",
      phone: "98401 22341",
      email: "orders@annachistationery.example"
    },
    {
      id: "SUP-02",
      code: "SVS",
      name: "Saravana Stores",
      phone: "98402 33452",
      email: "supply@saravanastores.example"
    },
    {
      id: "SUP-03",
      code: "PDS",
      name: "Pandian Stores",
      phone: "98403 44563",
      email: "sales@pandianstores.example"
    },
    {
      id: "SUP-04",
      code: "AAA",
      name: "All in All Azhagu Raja Stationery Mart",
      phone: "98404 55674",
      email: "dispatch@azhaguraja.example"
    },
    {
      id: "SUP-05",
      code: "SBT",
      name: "Sri Balaji Paper & Books",
      phone: "98405 66785",
      email: "orders@sribalajipaper.example"
    }
  ];

  const ITEMS = [
    // 1. Notebooks & Paper Products (8 items)
    { sku: "NBP-0001", name: "A4 Ruled Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 38.00, price: 55.00, qty: 18, reorderLevel: 20, supplierId: "SUP-01", active: true },
    { sku: "NBP-0002", name: "A4 Unruled Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 36.00, price: 52.00, qty: 34, reorderLevel: 15, supplierId: "SUP-01", active: true },
    { sku: "NBP-0003", name: "Long Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 30.00, price: 45.00, qty: 48, reorderLevel: 20, supplierId: "SUP-01", active: true },
    { sku: "NBP-0004", name: "Short Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 18.00, price: 28.00, qty: 12, reorderLevel: 20, supplierId: "SUP-01", active: true },
    { sku: "NBP-0005", name: "Spiral Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 52.00, price: 78.00, qty: 26, reorderLevel: 12, supplierId: "SUP-01", active: true },
    { sku: "NBP-0006", name: "Drawing Book", category: "Notebooks & Paper Products", unit: "pcs", cost: 42.00, price: 65.00, qty: 30, reorderLevel: 12, supplierId: "SUP-01", active: true },
    { sku: "NBP-0007", name: "Practical Record Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 64.00, price: 95.00, qty: 8, reorderLevel: 12, supplierId: "SUP-01", active: true },
    { sku: "NBP-0008", name: "Graph Notebook", category: "Notebooks & Paper Products", unit: "pcs", cost: 28.00, price: 45.00, qty: 0, reorderLevel: 10, supplierId: "SUP-01", active: true },

    // 2. Pens (7 items)
    { sku: "PEN-0001", name: "Blue Ball Pen", category: "Pens", unit: "pcs", cost: 6.00, price: 10.00, qty: 95, reorderLevel: 30, supplierId: "SUP-02", active: true },
    { sku: "PEN-0002", name: "Black Ball Pen", category: "Pens", unit: "pcs", cost: 6.00, price: 10.00, qty: 72, reorderLevel: 30, supplierId: "SUP-02", active: true },
    { sku: "PEN-0003", name: "Red Ball Pen", category: "Pens", unit: "pcs", cost: 6.00, price: 10.00, qty: 14, reorderLevel: 20, supplierId: "SUP-02", active: true },
    { sku: "PEN-0004", name: "Gel Pen", category: "Pens", unit: "pcs", cost: 12.00, price: 20.00, qty: 58, reorderLevel: 25, supplierId: "SUP-02", active: true },
    { sku: "PEN-0005", name: "Ink Pen", category: "Pens", unit: "pcs", cost: 45.00, price: 70.00, qty: 19, reorderLevel: 10, supplierId: "SUP-02", active: true },
    { sku: "PEN-0006", name: "Permanent Marker", category: "Pens", unit: "pcs", cost: 16.00, price: 25.00, qty: 9, reorderLevel: 18, supplierId: "SUP-02", active: true },
    { sku: "PEN-0007", name: "Whiteboard Marker", category: "Pens", unit: "pcs", cost: 22.00, price: 35.00, qty: 32, reorderLevel: 15, supplierId: "SUP-02", active: true },

    // 3. Pencils & Erasers (6 items)
    { sku: "PNC-0001", name: "HB Pencil", category: "Pencils & Erasers", unit: "box", cost: 42.00, price: 65.00, qty: 24, reorderLevel: 12, supplierId: "SUP-02", active: true },
    { sku: "PNC-0002", name: "2B Pencil", category: "Pencils & Erasers", unit: "box", cost: 48.00, price: 72.00, qty: 7, reorderLevel: 12, supplierId: "SUP-02", active: true },
    { sku: "PNC-0003", name: "Mechanical Pencil", category: "Pencils & Erasers", unit: "pcs", cost: 24.00, price: 38.00, qty: 36, reorderLevel: 15, supplierId: "SUP-02", active: true },
    { sku: "PNC-0004", name: "Pencil Sharpener", category: "Pencils & Erasers", unit: "pcs", cost: 5.00, price: 10.00, qty: 80, reorderLevel: 25, supplierId: "SUP-05", active: true },
    { sku: "PNC-0005", name: "Rubber Eraser", category: "Pencils & Erasers", unit: "pcs", cost: 4.00, price: 8.00, qty: 0, reorderLevel: 25, supplierId: "SUP-05", active: true },
    { sku: "PNC-0006", name: "Dust-Free Eraser", category: "Pencils & Erasers", unit: "box", cost: 62.00, price: 95.00, qty: 6, reorderLevel: 10, supplierId: "SUP-05", active: true },

    // 4. Art & Craft Supplies (7 items)
    { sku: "ART-0001", name: "Watercolour Set", category: "Art & Craft Supplies", unit: "box", cost: 76.00, price: 115.00, qty: 19, reorderLevel: 8, supplierId: "SUP-03", active: true },
    { sku: "ART-0002", name: "Acrylic Paint Set", category: "Art & Craft Supplies", unit: "box", cost: 145.00, price: 210.00, qty: 5, reorderLevel: 8, supplierId: "SUP-03", active: true },
    { sku: "ART-0003", name: "Crayon Box", category: "Art & Craft Supplies", unit: "box", cost: 45.00, price: 70.00, qty: 32, reorderLevel: 12, supplierId: "SUP-03", active: true },
    { sku: "ART-0004", name: "Colour Pencil Set", category: "Art & Craft Supplies", unit: "box", cost: 84.00, price: 125.00, qty: 26, reorderLevel: 10, supplierId: "SUP-03", active: true },
    { sku: "ART-0005", name: "Sketch Pen Set", category: "Art & Craft Supplies", unit: "box", cost: 52.00, price: 80.00, qty: 11, reorderLevel: 12, supplierId: "SUP-03", active: true },
    { sku: "ART-0006", name: "Paint Brush", category: "Art & Craft Supplies", unit: "pcs", cost: 18.00, price: 30.00, qty: 44, reorderLevel: 15, supplierId: "SUP-03", active: true },
    { sku: "ART-0007", name: "Drawing Sheet", category: "Art & Craft Supplies", unit: "pcs", cost: 6.00, price: 12.00, qty: 120, reorderLevel: 40, supplierId: "SUP-03", active: true },

    // 5. Office Supplies (6 items)
    { sku: "OFF-0001", name: "Stapler", category: "Office Supplies", unit: "pcs", cost: 85.00, price: 125.00, qty: 8, reorderLevel: 10, supplierId: "SUP-04", active: true },
    { sku: "OFF-0002", name: "Stapler Pins", category: "Office Supplies", unit: "box", cost: 14.00, price: 24.00, qty: 65, reorderLevel: 25, supplierId: "SUP-04", active: true },
    { sku: "OFF-0003", name: "Paper Clips", category: "Office Supplies", unit: "box", cost: 18.00, price: 30.00, qty: 38, reorderLevel: 15, supplierId: "SUP-04", active: true },
    { sku: "OFF-0004", name: "Binder Clips", category: "Office Supplies", unit: "box", cost: 28.00, price: 45.00, qty: 9, reorderLevel: 12, supplierId: "SUP-04", active: true },
    { sku: "OFF-0005", name: "Glue Stick", category: "Office Supplies", unit: "pcs", cost: 20.00, price: 32.00, qty: 42, reorderLevel: 15, supplierId: "SUP-04", active: true },
    { sku: "OFF-0006", name: "Adhesive Tape", category: "Office Supplies", unit: "pcs", cost: 15.00, price: 25.00, qty: 10, reorderLevel: 20, supplierId: "SUP-04", active: true },

    // 6. School & General Supplies (6 items)
    { sku: "SCH-0001", name: "Scale (30 cm)", category: "School & General Supplies", unit: "pcs", cost: 10.00, price: 18.00, qty: 76, reorderLevel: 25, supplierId: "SUP-05", active: true },
    { sku: "SCH-0002", name: "Geometry Box", category: "School & General Supplies", unit: "pcs", cost: 95.00, price: 145.00, qty: 16, reorderLevel: 10, supplierId: "SUP-05", active: true },
    { sku: "SCH-0003", name: "Scissors", category: "School & General Supplies", unit: "pcs", cost: 54.00, price: 85.00, qty: 22, reorderLevel: 10, supplierId: "SUP-05", active: true },
    { sku: "SCH-0004", name: "Fevicol Glue", category: "School & General Supplies", unit: "pcs", cost: 28.00, price: 45.00, qty: 11, reorderLevel: 15, supplierId: "SUP-05", active: true },
    { sku: "SCH-0005", name: "Highlighter", category: "School & General Supplies", unit: "pcs", cost: 22.00, price: 35.00, qty: 34, reorderLevel: 15, supplierId: "SUP-05", active: true },
    { sku: "SCH-0006", name: "Correction Pen", category: "School & General Supplies", unit: "pcs", cost: 26.00, price: 40.00, qty: 6, reorderLevel: 12, supplierId: "SUP-05", active: true }
  ];

  const INITIAL_MOVEMENTS = [
    { id: "MOV-1001", date: "2026-12-10", sku: "NBP-0001", itemName: "A4 Ruled Notebook", type: "In", qty: 30, party: "Annachi Stationery Mart", reference: "INV-8710", balance: 30 },
    { id: "MOV-1002", date: "2026-12-12", sku: "NBP-0001", itemName: "A4 Ruled Notebook", type: "Out", qty: 12, party: "Sale", reference: "BILL-4012", balance: 18 },
    { id: "MOV-1003", date: "2026-12-13", sku: "PEN-0001", itemName: "Blue Ball Pen", type: "In", qty: 120, party: "Saravana Stores", reference: "INV-5540", balance: 120 },
    { id: "MOV-1004", date: "2026-12-14", sku: "PEN-0001", itemName: "Blue Ball Pen", type: "Out", qty: 25, party: "Sale", reference: "BILL-4058", balance: 95 },
    { id: "MOV-1005", date: "2026-12-15", sku: "ART-0002", itemName: "Acrylic Paint Set", type: "In", qty: 12, party: "Pandian Stores", reference: "INV-2201", balance: 12 },
    { id: "MOV-1006", date: "2026-12-16", sku: "ART-0002", itemName: "Acrylic Paint Set", type: "Out", qty: 7, party: "Sale", reference: "BILL-4109", balance: 5 },
    { id: "MOV-1007", date: "2026-12-17", sku: "OFF-0004", itemName: "Binder Clips", type: "Out", qty: 4, party: "Damage", reference: "DMG-019", balance: 9 },
    { id: "MOV-1008", date: "2026-12-18", sku: "PNC-0005", itemName: "Rubber Eraser", type: "Out", qty: 10, party: "Sale", reference: "BILL-4152", balance: 0 },
    { id: "MOV-1009", date: "2026-12-19", sku: "PNC-0006", itemName: "Dust-Free Eraser", type: "Out", qty: 5, party: "Return to supplier", reference: "RET-302", balance: 6 },
    { id: "MOV-1010", date: "2026-12-20", sku: "OFF-0006", itemName: "Adhesive Tape", type: "In", qty: 25, party: "All in All Azhagu Raja Stationery Mart", reference: "INV-8812", balance: 25 }
  ];

  window.STOCKKEEPER_SEED = {
    CATEGORIES,
    SUPPLIERS,
    ITEMS,
    INITIAL_MOVEMENTS
  };
})();
