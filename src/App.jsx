import React, { useRef, useState, useEffect } from "react";

const createMenuImage = (photoId) =>
  `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=320&h=320`;

const createCategory = (name, items, imageIds) => {
  if (items.length !== imageIds.length) {
    throw new Error(`Missing menu image mapping for ${name}.`);
  }

  return {
    name,
    items: items.map(([itemName, price], index) => ({
      id: `${name}-${itemName}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: itemName,
      price,
      image: createMenuImage(imageIds[index]),
    })),
  };
};

const INITIAL_CATEGORIES = [
  createCategory(
    "Veg Pizza",
    [
      ["Veg Pizza", 140],
      ["Veg Cheese Pizza", 160],
      ["Sweet Corn Pizza", 150],
      ["Paneer Pizza", 180],
      ["Mushroom Pizza", 180],
      ["Special Pizza", 240],
    ],
    [11975887, 41269097, 17403901, 31596394, 8609973, 17403900],
  ),
  createCategory(
    "Chicken Pizza",
    [
      ["Chicken Pizza", 170],
      ["Chicken Cheese Pizza", 200],
      ["Crispy Chicken Pizza", 190],
      ["Chicken Golden Delight Pizza", 200],
      ["BBQ Chicken Pizza", 200],
      ["Special Chicken Pizza", 260],
    ],
    [5639547, 20115307, 19786209, 33458051, 38187201, 14525952],
  ),
  createCategory(
    "Veg Burger",
    [
      ["Veg Burger", 70],
      ["Veg Cheese Burger", 80],
      ["Paneer Cheese Burger", 90],
      ["Mexican Cheese Burger", 100],
    ],
    [34407507, 32807693, 5374419, 5639672],
  ),
  createCategory(
    "Chicken Burger",
    [
      ["Chicken Burger", 80],
      ["Chicken Cheese Burger", 90],
      ["Crispy Chicken Burger", 100],
      ["Tandoori Chicken Burger", 100],
    ],
    [9207184, 34407059, 38036571, 17121731],
  ),
  createCategory(
    "Veg Sandwich",
    [
      ["Veg Sandwich", 70],
      ["Veg Cheese Sandwich", 80],
      ["Paneer Cheese Sandwich", 90],
      ["Sweet Corn Sandwich", 90],
    ],
    [35658543, 9240536, 29747752, 35054704],
  ),
  createCategory(
    "Chicken Sandwich",
    [
      ["Chicken Sandwich", 80],
      ["Chicken Cheese Sandwich", 90],
      ["Crispy Chicken Sandwich", 100],
      ["Tandoori Chicken Sandwich", 100],
    ],
    [41239965, 17569017, 12469931, 8130750],
  ),
  createCategory(
    "Veg Wrap",
    [
      ["Veg Wrap", 90],
      ["Veg Cheese Wrap", 100],
      ["Veg Paneer Wrap", 100],
    ],
    [34644336, 13778563, 5112578],
  ),
  createCategory(
    "Chicken Wrap",
    [
      ["Chicken Wrap", 100],
      ["Chicken Cheese Wrap", 110],
      ["Chicken Loaded Wrap", 130],
    ],
    [10027451, 38108419, 29306505],
  ),
  createCategory(
    "Fries",
    [
      ["Classic Fries", 50],
      ["Peri Peri Fries", 70],
    ],
    [5779487, 29150162],
  ),
  createCategory(
    "Veg Fingers",
    [
      ["6 Pc Veg Fingers", 90],
      ["12 Pc Veg Fingers", 170],
    ],
    [5639378, 39853099],
  ),
  createCategory(
    "Chicken Fingers",
    [
      ["6 Pc Chicken Fingers", 140],
      ["12 Pc Chicken Fingers", 260],
    ],
    [16265225, 7963208],
  ),
  createCategory(
    "Veg Momos",
    [
      ["6 Pc Momos", 120],
      ["12 Pc Momos", 240],
    ],
    [33670191, 41076413],
  ),
  createCategory(
    "Chicken Momos",
    [
      ["6 Pc Chicken Momos", 140],
      ["12 Pc Chicken Momos", 240],
    ],
    [18803174, 18803177],
  ),
  createCategory(
    "Pasta",
    [
      ["Penne Alfredo Pasta", 140],
      ["Arrabbiata Pasta", 180],
    ],
    [31637793, 37180268],
  ),
  createCategory(
    "Crispy Chicken",
    [
      ["4 Pc Lollipop", 160],
      ["6 Pc Lollipop", 240],
      ["12 Pc Lollipop", 460],
      ["6 Pc Boneless Strips", 180],
      ["12 Pc Boneless Strips", 330],
      ["Chicken Popcorn", 150],
      ["2 Pc Crispy Chicken", 140],
      ["4 Pc Crispy Chicken", 260],
      ["6 Pc Crispy Chicken", 400],
      ["4 Pc Wings", 110],
      ["6 Pc Wings", 150],
      ["12 Pc Wings", 300],
    ],
    [
      36989868, 27562875, 6369302, 36863569, 17398001, 8862763, 38366578,
      11118934, 12339111, 29935191, 17628576, 11502375,
    ],
  ),
  createCategory(
    "Milkshake",
    [
      ["Vanilla Milk Shake", 70],
      ["Strawberry Milk Shake", 70],
      ["Pista Milk Shake", 70],
      ["Butter Scotch Milk Shake", 100],
      ["Chocolate Milk Shake", 100],
      ["Black Currant Milk Shake", 100],
      ["Mango Badam Milk Shake", 100],
      ["Blue Berry Milk Shake", 100],
      ["KitKat Milk Shake", 100],
      ["Oreo Milk Shake", 120],
      ["Dry Fruits Figaro Milk Shake", 120],
    ],
    [
      34711204, 6463660, 32938774, 28525197, 14662100, 6463666, 18142621,
      17429505, 3342301, 25469620, 7429622,
    ],
  ),
  createCategory(
    "Cold Coffee",
    [
      ["Vanilla Cold Coffee", 90],
      ["Butter Scotch Cold Coffee", 100],
      ["Chocolate Cold Coffee", 100],
      ["Caramel Cold Coffee", 100],
    ],
    [33542190, 37464365, 35229818, 32957608],
  ),
  createCategory(
    "Nachos",
    [
      ["Veg Cheese Nachos", 140],
      ["Chicken Cheese Nachos", 160],
    ],
    [12557546, 29851128],
  ),
  createCategory(
    "Mocktails",
    [
      ["Blue Curacao", 50],
      ["Mint Mojito", 50],
      ["Strawberry Mojito", 50],
      ["Watermelon Mojito", 50],
      ["Green Apple Mojito", 50],
    ],
    [37662775, 4051220, 7259054, 4051265, 33129959],
  ),
  createCategory(
    "Waffles",
    [
      ["White Chocolate", 100],
      ["Dark Chocolate", 100],
      ["Pista", 100],
      ["Nutella", 120],
      ["Lotus Biscoff", 140],
      ["Triple Delight", 140],
    ],
    [5848187, 7786846, 19664626, 36999587, 4963802, 35054722],
  ),
  createCategory(
    "Dessert",
    [
      ["Sizzling Brownie", 100],
      ["Hot Chocolate Sundae", 90],
      ["Hot Chocolate", 100],
    ],
    [18784859, 1123252, 18580208],
  ),
  createCategory(
    "Ice Cream",
    [
      ["Vanilla", 50],
      ["Strawberry", 50],
      ["Pista", 50],
      ["Butter Scotch", 80],
      ["Chocolate", 80],
      ["Black Currant", 80],
      ["American Nuts", 100],
    ],
    [7761650, 9227980, 6412948, 38987559, 12843687, 28735384, 15155623],
  ),
  createCategory(
    "Beverages",
    [
      ["Cold Drink 250ml", 25],
      ["Cold Drink 150ml", 10],
      ["Water Bottle 1lt", 20],
      ["Water Bottle 1/2lt", 15],
    ],
    [4113661, 4113653, 31699476, 11860562],
  ),
];

const MENU_VERSION = "2026-11-unique-item-images";
const REPLACED_CATEGORY_NAMES = new Set([
  ...INITIAL_CATEGORIES.map((category) => category.name.toLowerCase()),
  "pizza",
  "burger",
  "wraps",
  "milkshakes",
  "mojitos",
  "fingers",
  "waffles",
]);

const filterMenuCategories = (categories, search) => {
  const query = search.trim().toLowerCase();
  if (!query) return categories;

  return categories
    .map((category) => {
      const categoryMatches = category.name.toLowerCase().includes(query);
      return {
        ...category,
        items: categoryMatches
          ? category.items
          : category.items.filter((item) =>
              item.name.toLowerCase().includes(query),
            ),
      };
    })
    .filter((category) => category.items.length > 0);
};

const getBillDateKey = (bill) => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(bill.dateKey || "")) {
    return bill.dateKey;
  }

  const orderDate = bill.orderId?.match(/-(\d{8})-/)?.[1];
  if (orderDate) {
    return `${orderDate.slice(0, 4)}-${orderDate.slice(4, 6)}-${orderDate.slice(6, 8)}`;
  }

  const parsedDate = new Date(bill.date);
  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getLocalDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const resizeMenuImage = (file) =>
  new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Choose an image file."));
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      reject(new Error("Choose an image smaller than 15 MB."));
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(imageUrl);
      const maxDimension = 640;
      const scale = Math.min(
        1,
        maxDimension / Math.max(image.width, image.height),
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("The image could not be processed on this device."));
        return;
      }

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
    };
    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error("The selected image could not be opened."));
    };
    image.src = imageUrl;
  });

export default function App() {
  const [activeTab, setActiveTab] = useState("Table");
  const [tableMenuSearch, setTableMenuSearch] = useState("");
  const [takeawayMenuSearch, setTakeawayMenuSearch] = useState("");
  const [selectedHistoryDate, setSelectedHistoryDate] = useState("");
  const [addingItemCategory, setAddingItemCategory] = useState(null);
  const [newItemName, setNewItemName] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemImage, setNewItemImage] = useState("");
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const cameraInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("moon_light_menu");
    if (!saved) return INITIAL_CATEGORIES;

    const savedCategories = JSON.parse(saved);
    if (localStorage.getItem("moon_light_menu_version") === MENU_VERSION) {
      return savedCategories;
    }

    const customCategories = savedCategories.filter(
      (category) =>
        !REPLACED_CATEGORY_NAMES.has(category.name.trim().toLowerCase()),
    );
    return [...INITIAL_CATEGORIES, ...customCategories];
  });

  const [tableOrders, setTableOrders] = useState(() => {
    const saved = localStorage.getItem("moon_light_table_orders");
    return saved
      ? JSON.parse(saved)
      : {
          1: { items: [] },
          2: { items: [] },
          3: { items: [] },
          4: { items: [] },
        };
  });

  const [takeawayItems, setTakeawayItems] = useState(() => {
    const saved = localStorage.getItem("moon_light_takeaway_current");
    return saved ? JSON.parse(saved) : [];
  });

  const [billsHistory, setBillsHistory] = useState(() => {
    const saved = localStorage.getItem("moon_light_bills_history");
    return saved ? JSON.parse(saved) : [];
  });
  const visibleHistoryBills = selectedHistoryDate
    ? billsHistory.filter(
        (bill) => getBillDateKey(bill) === selectedHistoryDate,
      )
    : billsHistory;
  const visibleTakeawayCategories = filterMenuCategories(
    categories,
    takeawayMenuSearch,
  );
  const visibleTableCategories = filterMenuCategories(
    categories,
    tableMenuSearch,
  );

  const [selectedTable, setSelectedTable] = useState(null);

  const handleMenuImageSelection = async (event, itemToUpdate) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const image = await resizeMenuImage(file);
      if (itemToUpdate) {
        setCategories((currentCategories) =>
          currentCategories.map((category) =>
            category.name === itemToUpdate.categoryName
              ? {
                  ...category,
                  items: category.items.map((item) =>
                    item.id === itemToUpdate.itemId ? { ...item, image } : item,
                  ),
                }
              : category,
          ),
        );
      } else {
        setNewItemImage(image);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const resetNewItemForm = () => {
    setAddingItemCategory(null);
    setNewItemName("");
    setNewItemPrice("");
    setNewItemImage("");
  };

  useEffect(() => {
    localStorage.setItem("moon_light_menu", JSON.stringify(categories));
    localStorage.setItem("moon_light_menu_version", MENU_VERSION);
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(
      "moon_light_table_orders",
      JSON.stringify(tableOrders),
    );
  }, [tableOrders]);

  useEffect(() => {
    localStorage.setItem(
      "moon_light_takeaway_current",
      JSON.stringify(takeawayItems),
    );
  }, [takeawayItems]);

  useEffect(() => {
    localStorage.setItem(
      "moon_light_bills_history",
      JSON.stringify(billsHistory),
    );
  }, [billsHistory]);

  const generateOrderId = (type) => {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomNum = Math.floor(100 + Math.random() * 900);
    return `${type === "Table" ? "TBL" : "TAW"}-${dateStr}-${randomNum}`;
  };

  const printReceipt = (orderData) => {
    const printWindow = window.open("", "_blank", "width=400,height=600");
    if (!printWindow) {
      alert("Please allow popups to print receipts.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${orderData.orderId}</title>
        <style>
          body { font-family: 'Courier New', Courier, monospace; font-size: 14px; padding: 20px; color: #000; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 10px; }
          th, td { text-align: left; padding: 4px 0; border-bottom: 1px dashed #ccc; font-size: 13px; }
          .total-section { margin-top: 10px; border-top: 2px solid #000; padding-top: 5px; }
          .footer { margin-top: 20px; text-align: center; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="center bold" style="font-size: 18px;">SRI GAYATHRI MOON LIGHT CAFE</div>
        <div class="center" style="font-size: 12px;">Feel The Taste</div>
        <hr style="border: 1px dashed #000; margin: 10px 0;" />
        <div><strong>Order ID:</strong> ${orderData.orderId}</div>
        <div><strong>Type:</strong> ${orderData.type} ${orderData.tableNo ? `(Table ${orderData.tableNo})` : ""}</div>
        <div><strong>Date/Time:</strong> ${orderData.date} ${orderData.time}</div>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${orderData.items
              .map(
                (i) => `
              <tr>
                <td>${i.name}</td>
                <td>${i.quantity}</td>
                <td>₹${i.price}</td>
                <td>₹${i.price * i.quantity}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
        <div class="total-section">
          <div style="display: flex; justify-content: space-between;" class="bold">
            <span>Grand Total:</span>
            <span>₹${orderData.totalAmount}</span>
          </div>
        </div>
        <div class="footer">
          <p>Thank you for visiting!<br/>Please come again! ☕</p>
        </div>
        <script>
          window.onload = function() { window.print(); window.close(); }
        </script>
      </body>
      </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const printHistoryReport = () => {
    if (visibleHistoryBills.length === 0) {
      alert("There are no bills to include in this report.");
      return;
    }

    const printWindow = window.open("", "_blank", "width=1000,height=800");
    if (!printWindow) {
      alert("Please allow popups to print the history report.");
      return;
    }

    const escapeHtml = (value) =>
      String(value ?? "").replace(
        /[&<>"']/g,
        (character) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[character],
      );
    const totalAmount = visibleHistoryBills.reduce(
      (sum, bill) => sum + bill.totalAmount,
      0,
    );
    const tableOrdersCount = visibleHistoryBills.filter(
      (bill) => bill.type === "Table Order",
    ).length;
    const takeawayOrdersCount = visibleHistoryBills.filter(
      (bill) => bill.type === "Takeaway",
    ).length;
    const reportDate = selectedHistoryDate
      ? new Date(`${selectedHistoryDate}T00:00:00`).toLocaleDateString()
      : "All dates";
    const rows = visibleHistoryBills
      .map((bill, index) => {
        const items = bill.items
          .map(
            (item) => `${escapeHtml(item.name)} × ${escapeHtml(item.quantity)}`,
          )
          .join("<br>");
        const orderType = bill.tableNo
          ? `${bill.type} (Table ${bill.tableNo})`
          : bill.type;

        return `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHtml(bill.orderId)}</td>
          <td>${escapeHtml(orderType)}</td>
          <td>${escapeHtml(bill.date)}<br>${escapeHtml(bill.time)}</td>
          <td>${items}</td>
          <td class="amount">₹${escapeHtml(bill.totalAmount)}</td>
        </tr>
      `;
      })
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Billing History Report</title>
        <style>
          @page { size: landscape; margin: 16mm; }
          body { font-family: Arial, sans-serif; color: #1e293b; margin: 0; font-size: 12px; }
          header { border-bottom: 2px solid #d97706; padding-bottom: 12px; margin-bottom: 20px; }
          h1 { margin: 0 0 5px; font-size: 22px; }
          .subtitle { color: #64748b; font-size: 12px; }
          .meta { display: flex; justify-content: space-between; margin-top: 12px; }
          .summary { display: flex; gap: 12px; margin-bottom: 18px; }
          .summary-card { flex: 1; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; }
          .summary-label { color: #64748b; font-size: 10px; text-transform: uppercase; }
          .summary-value { font-size: 16px; font-weight: bold; margin-top: 4px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; }
          tbody tr:nth-child(even) { background: #f8fafc; }
          .amount { text-align: right; white-space: nowrap; font-weight: bold; }
          tfoot td { font-weight: bold; background: #f1f5f9; }
          @media print { tr { break-inside: avoid; } }
        </style>
      </head>
      <body>
        <header>
          <h1>Sri Gayathri Moon Light Cafe</h1>
          <div class="subtitle">Billing History Report</div>
          <div class="meta">
            <span>Report date: ${escapeHtml(reportDate)}</span>
            <span>Generated: ${escapeHtml(new Date().toLocaleString())}</span>
          </div>
        </header>
        <section class="summary">
          <div class="summary-card">
            <div class="summary-label">Total bills</div>
            <div class="summary-value">${visibleHistoryBills.length}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Table orders</div>
            <div class="summary-value">${tableOrdersCount}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Takeaway orders</div>
            <div class="summary-value">${takeawayOrdersCount}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Total sales</div>
            <div class="summary-value">₹${escapeHtml(totalAmount)}</div>
          </div>
        </section>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Order type</th>
              <th>Date / Time</th>
              <th>Items</th>
              <th class="amount">Amount</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
          <tfoot>
            <tr>
              <td colspan="5">Grand total</td>
              <td class="amount">₹${escapeHtml(totalAmount)}</td>
            </tr>
          </tfoot>
        </table>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const printSalesReport = (reportBills, title, reportDate) => {
    if (reportBills.length === 0) {
      alert("There are no bills to include in this report.");
      return;
    }

    const printWindow = window.open("", "_blank", "width=900,height=800");
    if (!printWindow) {
      alert("Please allow popups to print the sales report.");
      return;
    }

    const escapeHtml = (value) =>
      String(value ?? "").replace(
        /[&<>"']/g,
        (character) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[character],
      );
    const totalAmount = reportBills.reduce(
      (sum, bill) => sum + bill.totalAmount,
      0,
    );
    const tableOrdersCount = reportBills.filter(
      (bill) => bill.type === "Table Order",
    ).length;
    const takeawayOrdersCount = reportBills.filter(
      (bill) => bill.type === "Takeaway",
    ).length;
    const rows = reportBills
      .map((bill, index) => {
        const orderType = bill.tableNo
          ? `${bill.type} (Table ${bill.tableNo})`
          : bill.type;
        const items = bill.items
          .map(
            (item) =>
              `${escapeHtml(item.name)} × ${escapeHtml(item.quantity)} @ ₹${escapeHtml(item.price)}`,
          )
          .join("<br>");

        return `
          <tr>
            <td>${index + 1}</td>
            <td>
              <strong>${escapeHtml(bill.orderId)}</strong><br>
              ${escapeHtml(orderType)}<br>
              <span class="muted">${escapeHtml(bill.date)} ${escapeHtml(bill.time)}</span>
            </td>
            <td>${items}</td>
            <td class="amount">₹${escapeHtml(bill.totalAmount)}</td>
          </tr>
        `;
      })
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: portrait; margin: 14mm; }
          * { box-sizing: border-box; }
          body { font-family: Arial, sans-serif; color: #172033; margin: 0; font-size: 10px; }
          header { border-bottom: 2px solid #536b9b; padding-bottom: 10px; margin-bottom: 14px; }
          h1 { margin: 0 0 4px; font-size: 20px; }
          .subtitle { color: #58677f; font-size: 12px; }
          .meta { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; color: #36445a; }
          .summary { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 14px; }
          .summary-card { border: 1px solid #cbd5e1; border-radius: 5px; padding: 8px; }
          .summary-label { color: #64748b; font-size: 9px; text-transform: uppercase; }
          .summary-value { font-size: 14px; font-weight: bold; margin-top: 3px; }
          table { width: 100%; border-collapse: collapse; table-layout: fixed; }
          th, td { border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
          th { background: #edf2f8; font-size: 9px; text-transform: uppercase; }
          th:first-child, td:first-child { width: 7%; text-align: center; }
          th:nth-child(2), td:nth-child(2) { width: 35%; }
          th:nth-child(3), td:nth-child(3) { width: 40%; }
          th:last-child, td:last-child { width: 18%; }
          tbody tr:nth-child(even) { background: #f7f9fc; }
          .muted { color: #64748b; font-size: 9px; }
          .amount { text-align: right; white-space: nowrap; font-weight: bold; }
          tfoot td { font-weight: bold; background: #edf2f8; }
          @media print { tr { break-inside: avoid; } }
        </style>
      </head>
      <body>
        <header>
          <h1>Sri Gayathri Moon Light Cafe</h1>
          <div class="subtitle">${escapeHtml(title)}</div>
          <div class="meta">
            <span>Report period: ${escapeHtml(reportDate)}</span>
            <span>Generated: ${escapeHtml(new Date().toLocaleString())}</span>
          </div>
        </header>
        <section class="summary">
          <div class="summary-card">
            <div class="summary-label">Total bills</div>
            <div class="summary-value">${reportBills.length}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Total sales</div>
            <div class="summary-value">₹${escapeHtml(totalAmount)}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Table orders</div>
            <div class="summary-value">${tableOrdersCount}</div>
          </div>
          <div class="summary-card">
            <div class="summary-label">Takeaway orders</div>
            <div class="summary-value">${takeawayOrdersCount}</div>
          </div>
        </section>
        <table>
          <thead>
            <tr><th>#</th><th>Order details</th><th>Items</th><th class="amount">Amount</th></tr>
          </thead>
          <tbody>${rows}</tbody>
          <tfoot>
            <tr><td colspan="3">Grand total</td><td class="amount">₹${escapeHtml(totalAmount)}</td></tr>
          </tfoot>
        </table>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const saveTableOrder = (tableNo) => {
    const current = tableOrders[tableNo];
    if (!current || !current.items || current.items.length === 0) {
      alert("No items in this table order to save.");
      return;
    }
    const now = new Date();
    const newBill = {
      orderId: generateOrderId(`Table-${tableNo}`),
      type: "Table Order",
      tableNo: tableNo,
      date: now.toLocaleDateString(),
      dateKey: getLocalDateKey(now),
      time: now.toLocaleTimeString(),
      items: current.items,
      totalAmount: current.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0,
      ),
    };

    setBillsHistory([newBill, ...billsHistory]);
    setTableOrders({
      ...tableOrders,
      [tableNo]: { items: [] },
    });
    setSelectedTable(null);
    alert(`Table ${tableNo} order saved permanently and bill generated!`);
  };

  const saveTakeawayOrder = () => {
    if (takeawayItems.length === 0) {
      alert("No items in takeaway order.");
      return;
    }
    const now = new Date();
    const newBill = {
      orderId: generateOrderId("Takeaway"),
      type: "Takeaway",
      tableNo: null,
      date: now.toLocaleDateString(),
      dateKey: getLocalDateKey(now),
      time: now.toLocaleTimeString(),
      items: takeawayItems,
      totalAmount: takeawayItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0,
      ),
    };

    setBillsHistory([newBill, ...billsHistory]);
    setTakeawayItems([]);
    alert("Takeaway order saved successfully!");
  };

  return (
    <div className="moon-theme min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🍕🍔</span>
            <div>
              <h1 className="text-xl font-bold tracking-wide">
                Sri Gayathri Moon Light Cafe
              </h1>
              <p className="text-xs text-slate-400">
                POS & Billing Management System
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2 justify-center">
            {["Table", "Takeaway", "Total", "History", "Edit"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-amber-500 text-slate-950 font-bold shadow"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {activeTab === "Table" && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Table Management
              </h2>
              <p className="text-sm text-slate-500">
                Select a table corner below to manage orders and billing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[450px] relative p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
              {[1, 2, 3, 4].map((tblNo) => {
                const itemCount =
                  tableOrders[tblNo]?.items?.reduce(
                    (s, i) => s + i.quantity,
                    0,
                  ) || 0;
                const totalAmt =
                  tableOrders[tblNo]?.items?.reduce(
                    (s, i) => s + i.price * i.quantity,
                    0,
                  ) || 0;

                return (
                  <div
                    key={tblNo}
                    onClick={() => setSelectedTable(tblNo)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between shadow-sm hover:shadow-md ${
                      itemCount > 0
                        ? "border-amber-500 bg-amber-50/40"
                        : "border-slate-200 bg-slate-50 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">🪑</span>
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">
                            Table {tblNo}
                          </h3>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-semibold ${itemCount > 0 ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-600"}`}
                          >
                            {itemCount > 0
                              ? `${itemCount} items added`
                              : "Available"}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-slate-400">
                        Corner {tblNo}
                      </span>
                    </div>

                    <div className="mt-6 flex justify-between items-end">
                      <div>
                        <p className="text-xs text-slate-500">Current Total</p>
                        <p className="text-xl font-black text-slate-900">
                          ₹{totalAmt}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800">
                        Open Order →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "Takeaway" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-800 mb-4">
                  Takeaway Menu
                </h2>
                <input
                  type="search"
                  value={takeawayMenuSearch}
                  onChange={(event) =>
                    setTakeawayMenuSearch(event.target.value)
                  }
                  placeholder="Search menu items..."
                  aria-label="Search takeaway menu items"
                  className="w-full mb-5 rounded-xl border border-slate-300 px-4 py-3 text-sm"
                />
                <div className="space-y-6">
                  {visibleTakeawayCategories.map((cat) => (
                    <div key={cat.name}>
                      <h3 className="text-sm font-bold text-amber-700 uppercase tracking-wider mb-3">
                        {cat.name}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {cat.items.map((item) => (
                          <div
                            key={item.id}
                            className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center gap-3 hover:border-slate-300"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-16 h-16 object-cover rounded-lg shrink-0"
                                />
                              )}
                              <div>
                                <p className="font-semibold text-slate-800 text-sm">
                                  {item.name}
                                </p>
                                <p className="text-xs text-slate-500 font-bold">
                                  ₹{item.price}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                const existing = takeawayItems.find(
                                  (i) => i.id === item.id,
                                );
                                if (existing) {
                                  setTakeawayItems(
                                    takeawayItems.map((i) =>
                                      i.id === item.id
                                        ? { ...i, quantity: i.quantity + 1 }
                                        : i,
                                    ),
                                  );
                                } else {
                                  setTakeawayItems([
                                    ...takeawayItems,
                                    { ...item, quantity: 1 },
                                  ]);
                                }
                              }}
                              className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-amber-400"
                            >
                              + Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  {visibleTakeawayCategories.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-500">
                      No menu items match “{takeawayMenuSearch}”.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between h-fit sticky top-20">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">
                  Takeaway Order Summary
                </h3>
                {takeawayItems.length === 0 ? (
                  <p className="text-sm text-slate-400 py-8 text-center">
                    No items added to takeaway yet.
                  </p>
                ) : (
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                    {takeawayItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"
                      >
                        <div className="flex-1 pr-2">
                          <p className="text-xs font-bold text-slate-800">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            ₹{item.price} × {item.quantity} = ₹
                            {item.price * item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <button
                            onClick={() => {
                              if (item.quantity > 1) {
                                setTakeawayItems(
                                  takeawayItems.map((i) =>
                                    i.id === item.id
                                      ? { ...i, quantity: i.quantity - 1 }
                                      : i,
                                  ),
                                );
                              } else {
                                setTakeawayItems(
                                  takeawayItems.filter((i) => i.id !== item.id),
                                );
                              }
                            }}
                            className="w-6 h-6 bg-slate-200 rounded font-bold text-xs flex items-center justify-center hover:bg-slate-300"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => {
                              setTakeawayItems(
                                takeawayItems.map((i) =>
                                  i.id === item.id
                                    ? { ...i, quantity: i.quantity + 1 }
                                    : i,
                                ),
                              );
                            }}
                            className="w-6 h-6 bg-slate-200 rounded font-bold text-xs flex items-center justify-center hover:bg-slate-300"
                          >
                            +
                          </button>
                          <button
                            onClick={() =>
                              setTakeawayItems(
                                takeawayItems.filter((i) => i.id !== item.id),
                              )
                            }
                            className="text-red-500 hover:text-red-700 ml-1 text-xs font-bold px-1"
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-slate-600">
                    Total Amount:
                  </span>
                  <span className="text-xl font-black text-slate-900">
                    ₹
                    {takeawayItems.reduce(
                      (sum, i) => sum + i.price * i.quantity,
                      0,
                    )}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setTakeawayItems([])}
                    className="flex-1 py-2.5 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Close (Temp)
                  </button>
                  <button
                    onClick={saveTakeawayOrder}
                    className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
                  >
                    Save & Close
                  </button>
                </div>
                {takeawayItems.length > 0 && (
                  <button
                    onClick={() =>
                      printReceipt({
                        orderId: "TAW-PREVIEW",
                        type: "Takeaway",
                        date: new Date().toLocaleDateString(),
                        time: new Date().toLocaleTimeString(),
                        items: takeawayItems,
                        totalAmount: takeawayItems.reduce(
                          (sum, i) => sum + i.price * i.quantity,
                          0,
                        ),
                      })
                    }
                    className="w-full mt-2 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-amber-400"
                  >
                    🖨 Print Bill / Receipt
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "Total" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Today's Orders & Summary
                </h2>
                <p className="text-sm text-slate-500">
                  Overview of all table orders and takeaway orders recorded
                  today.
                </p>
              </div>
              <button
                onClick={() => {
                  const now = new Date();
                  const todayKey = getLocalDateKey(now);
                  const today = now.toLocaleDateString();
                  const todaysBills = billsHistory.filter(
                    (bill) => getBillDateKey(bill) === todayKey,
                  );
                  printSalesReport(todaysBills, "Daily Sales Report", today);
                }}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 shadow"
              >
                📥 Download/Print Day Report (PDF)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2 flex justify-between items-center">
                    <span>Table Orders</span>
                    <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-semibold">
                      Total: ₹
                      {billsHistory
                        .filter((b) => b.type === "Table Order")
                        .reduce((s, b) => s + b.totalAmount, 0)}
                    </span>
                  </h3>

                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                    {billsHistory.filter((b) => b.type === "Table Order")
                      .length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-6">
                        No table orders recorded yet.
                      </p>
                    ) : (
                      billsHistory
                        .filter((b) => b.type === "Table Order")
                        .map((bill) => (
                          <div
                            key={bill.orderId}
                            className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center"
                          >
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-bold text-xs text-slate-900">
                                  {bill.orderId}
                                </span>
                                <span className="bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.5 rounded font-bold">
                                  Table {bill.tableNo}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 mt-1">
                                {bill.items.length} items • {bill.time}
                              </p>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="font-black text-slate-900 text-sm">
                                ₹{bill.totalAmount}
                              </span>
                              <button
                                onClick={() => printReceipt(bill)}
                                className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-amber-400"
                              >
                                🖨 Print
                              </button>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2 flex justify-between items-center">
                    <span>Takeaway Orders</span>
                    <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-semibold">
                      Total: ₹
                      {billsHistory
                        .filter((b) => b.type === "Takeaway")
                        .reduce((s, b) => s + b.totalAmount, 0)}
                    </span>
                  </h3>

                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                    {billsHistory.filter((b) => b.type === "Takeaway")
                      .length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-6">
                        No takeaway orders recorded yet.
                      </p>
                    ) : (
                      billsHistory
                        .filter((b) => b.type === "Takeaway")
                        .map((bill) => (
                          <div
                            key={bill.orderId}
                            className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center"
                          >
                            <div>
                              <span className="font-bold text-xs text-slate-900">
                                {bill.orderId}
                              </span>
                              <p className="text-xs text-slate-500 mt-1">
                                {bill.items.length} items • {bill.time}
                              </p>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="font-black text-slate-900 text-sm">
                                ₹{bill.totalAmount}
                              </span>
                              <button
                                onClick={() => printReceipt(bill)}
                                className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-amber-400"
                              >
                                🖨 Print
                              </button>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center shadow">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                  Grand Total (Tables + Takeaways)
                </p>
                <p className="text-2xl font-black mt-1">
                  ₹{billsHistory.reduce((s, b) => s + b.totalAmount, 0)}
                </p>
              </div>
              <button
                onClick={() => {
                  printSalesReport(
                    billsHistory,
                    "Complete Sales Report",
                    "All dates",
                  );
                }}
                className="px-5 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400"
              >
                🖨 Print Complete Report
              </button>
            </div>
          </div>
        )}

        {activeTab === "History" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Billing History
                </h2>
                <p className="text-sm text-slate-500">
                  View and print bills by date.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
                  Select date
                  <input
                    type="date"
                    value={selectedHistoryDate}
                    onChange={(event) =>
                      setSelectedHistoryDate(event.target.value)
                    }
                    className="px-3 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-800"
                  />
                </label>
                {selectedHistoryDate && (
                  <button
                    onClick={() => setSelectedHistoryDate("")}
                    className="px-3 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100"
                  >
                    Show all dates
                  </button>
                )}
                <button
                  onClick={printHistoryReport}
                  className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 shadow"
                >
                  📥 Print {selectedHistoryDate ? "Date" : "All History"} Report
                  (PDF)
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              {billsHistory.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-12">
                  No bill history available.
                </p>
              ) : visibleHistoryBills.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-12">
                  No bills found for the selected date.
                </p>
              ) : (
                <div className="space-y-4">
                  {visibleHistoryBills.map((bill) => (
                    <div
                      key={bill.orderId}
                      className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-900 text-sm">
                            {bill.orderId}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded font-bold ${bill.type === "Table Order" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
                          >
                            {bill.type}{" "}
                            {bill.tableNo ? `(Table ${bill.tableNo})` : ""}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {bill.date} at {bill.time} • {bill.items.length} items
                        </p>
                      </div>
                      <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
                        <span className="text-base font-black text-slate-900">
                          ₹{bill.totalAmount}
                        </span>
                        <button
                          onClick={() => printReceipt(bill)}
                          className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-amber-400"
                        >
                          🖨 Print Bill
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "Edit" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">
                    Menu Customization
                  </h2>
                  <p className="text-sm text-slate-500">
                    Add, edit, or remove menu categories and items.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setNewCategoryName("");
                    setIsAddingCategory((isOpen) => !isOpen);
                  }}
                  className="px-4 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-amber-400"
                >
                  + Add Category
                </button>
              </div>
              {isAddingCategory && (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    const categoryName = newCategoryName.trim();
                    if (
                      categories.some(
                        (category) =>
                          category.name.toLowerCase() ===
                          categoryName.toLowerCase(),
                      )
                    ) {
                      alert("A category with this name already exists.");
                      return;
                    }

                    setCategories((currentCategories) => [
                      ...currentCategories,
                      { name: categoryName, items: [] },
                    ]);
                    setIsAddingCategory(false);
                    setNewCategoryName("");
                  }}
                  className="mt-4 flex flex-col sm:flex-row gap-2"
                >
                  <input
                    autoFocus
                    required
                    value={newCategoryName}
                    onChange={(event) => setNewCategoryName(event.target.value)}
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    placeholder="Enter category name"
                    aria-label="New category name"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                  >
                    Save Category
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingCategory(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((cat, catIdx) => (
                <div
                  key={cat.name}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
                >
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="text-lg font-bold text-slate-800">
                      {cat.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          resetNewItemForm();
                          setAddingItemCategory(cat.name);
                        }}
                        className="px-3 py-1 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold hover:bg-amber-400"
                      >
                        + Add Item
                      </button>
                      <button
                        onClick={() => {
                          if (
                            !window.confirm(
                              `Delete the "${cat.name}" category and all of its menu items?`,
                            )
                          ) {
                            return;
                          }

                          setCategories((currentCategories) =>
                            currentCategories.filter(
                              (category) => category.name !== cat.name,
                            ),
                          );
                          if (addingItemCategory === cat.name) {
                            resetNewItemForm();
                          }
                        }}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-bold hover:bg-red-200"
                      >
                        Delete Category
                      </button>
                    </div>
                  </div>

                  {addingItemCategory === cat.name && (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        const price = Number(newItemPrice);
                        if (
                          !newItemName.trim() ||
                          !Number.isFinite(price) ||
                          price <= 0 ||
                          !newItemImage
                        ) {
                          alert(
                            "Enter an item name and valid price, and choose an item photo.",
                          );
                          return;
                        }

                        setCategories((currentCategories) =>
                          currentCategories.map((category) =>
                            category.name === cat.name
                              ? {
                                  ...category,
                                  items: [
                                    ...category.items,
                                    {
                                      id: "item_" + Date.now(),
                                      name: newItemName.trim(),
                                      price,
                                      image: newItemImage,
                                    },
                                  ],
                                }
                              : category,
                          ),
                        );
                        resetNewItemForm();
                      }}
                      className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
                    >
                      <label className="block text-xs font-bold text-slate-700">
                        Item name
                        <input
                          required
                          value={newItemName}
                          onChange={(event) =>
                            setNewItemName(event.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
                          placeholder="Enter item name"
                        />
                      </label>
                      <label className="block text-xs font-bold text-slate-700">
                        Price (₹)
                        <input
                          required
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={newItemPrice}
                          onChange={(event) =>
                            setNewItemPrice(event.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
                          placeholder="Enter price"
                        />
                      </label>
                      <div className="space-y-2">
                        <span className="block text-xs font-bold text-slate-700">
                          Item photo (required)
                        </span>
                        <input
                          ref={cameraInputRef}
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={handleMenuImageSelection}
                          className="hidden"
                        />
                        <input
                          ref={photoInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleMenuImageSelection}
                          className="hidden"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => cameraInputRef.current?.click()}
                            className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-300"
                          >
                            📷 Take photo
                          </button>
                          <button
                            type="button"
                            onClick={() => photoInputRef.current?.click()}
                            className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-300"
                          >
                            Choose from photos
                          </button>
                        </div>
                        {newItemImage && (
                          <img
                            src={newItemImage}
                            alt="Selected item preview"
                            className="h-24 w-24 rounded-lg border border-slate-200 object-cover"
                          />
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                        >
                          Save Item
                        </button>
                        <button
                          type="button"
                          onClick={resetNewItemForm}
                          className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-white"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-2">
                    {cat.items.map((item, itemIdx) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              ₹{item.price}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap justify-end gap-2">
                          <label className="cursor-pointer rounded bg-slate-200 px-2 py-1 text-xs font-bold hover:bg-slate-300">
                            Change Photo
                            <input
                              type="file"
                              accept="image/*"
                              aria-label={`Choose a new photo for ${item.name}`}
                              onChange={(event) =>
                                handleMenuImageSelection(event, {
                                  categoryName: cat.name,
                                  itemId: item.id,
                                })
                              }
                              className="hidden"
                            />
                          </label>
                          <button
                            onClick={() => {
                              const p = prompt("New price:", item.price);
                              if (p) {
                                const updated = [...categories];
                                updated[catIdx].items[itemIdx].price =
                                  Number(p);
                                setCategories(updated);
                              }
                            }}
                            className="px-2 py-1 bg-slate-200 rounded text-xs font-bold hover:bg-slate-300"
                          >
                            Edit Price
                          </button>
                          <button
                            onClick={() => {
                              const updated = [...categories];
                              updated[catIdx].items.splice(itemIdx, 1);
                              setCategories(updated);
                            }}
                            className="text-red-500 hover:text-red-700 font-bold text-xs px-2"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {selectedTable !== null && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">
                  Table {selectedTable} Order Management
                </h3>
                <p className="text-xs text-slate-400">
                  Add items or finalize billing
                </p>
              </div>
              <button
                onClick={() => setSelectedTable(null)}
                className="text-slate-400 hover:text-white font-bold text-xl px-2"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                  Select Menu Items
                </h4>
                <input
                  type="search"
                  value={tableMenuSearch}
                  onChange={(event) => setTableMenuSearch(event.target.value)}
                  placeholder="Search menu items..."
                  aria-label="Search table menu items"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {visibleTableCategories.map((cat) => (
                    <div key={cat.name}>
                      <span className="text-[11px] font-bold text-slate-400">
                        {cat.name}
                      </span>
                      {cat.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center bg-slate-50 p-2 rounded-lg border border-slate-200 mt-1"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                decoding="async"
                                className="h-12 w-12 rounded-md object-cover shrink-0"
                              />
                            )}
                            <div>
                              <p className="text-xs font-bold text-slate-800">
                                {item.name}
                              </p>
                              <p className="text-[10px] text-slate-500">
                                ₹{item.price}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              const currentItems =
                                tableOrders[selectedTable]?.items || [];
                              const existing = currentItems.find(
                                (i) => i.id === item.id,
                              );
                              let updated;
                              if (existing) {
                                updated = currentItems.map((i) =>
                                  i.id === item.id
                                    ? { ...i, quantity: i.quantity + 1 }
                                    : i,
                                );
                              } else {
                                updated = [
                                  ...currentItems,
                                  { ...item, quantity: 1 },
                                ];
                              }
                              setTableOrders({
                                ...tableOrders,
                                [selectedTable]: { items: updated },
                              });
                            }}
                            className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold rounded text-xs hover:bg-amber-400"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                  {visibleTableCategories.length === 0 && (
                    <p className="py-6 text-center text-sm text-slate-500">
                      No menu items match “{tableMenuSearch}”.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Table {selectedTable} Items
                  </h4>
                  {!tableOrders[selectedTable]?.items ||
                  tableOrders[selectedTable].items.length === 0 ? (
                    <p className="text-xs text-slate-400 py-6 text-center">
                      No items added to this table yet.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      {tableOrders[selectedTable].items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center bg-white p-2 rounded border border-slate-200"
                        >
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              ₹{item.price} × {item.quantity}
                            </p>
                          </div>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => {
                                const currentItems =
                                  tableOrders[selectedTable].items;
                                let updated;
                                if (item.quantity > 1) {
                                  updated = currentItems.map((i) =>
                                    i.id === item.id
                                      ? { ...i, quantity: i.quantity - 1 }
                                      : i,
                                  );
                                } else {
                                  updated = currentItems.filter(
                                    (i) => i.id !== item.id,
                                  );
                                }
                                setTableOrders({
                                  ...tableOrders,
                                  [selectedTable]: { items: updated },
                                });
                              }}
                              className="w-5 h-5 bg-slate-200 rounded text-xs font-bold flex items-center justify-center"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => {
                                const currentItems =
                                  tableOrders[selectedTable].items;
                                const updated = currentItems.map((i) =>
                                  i.id === item.id
                                    ? { ...i, quantity: i.quantity + 1 }
                                    : i,
                                );
                                setTableOrders({
                                  ...tableOrders,
                                  [selectedTable]: { items: updated },
                                });
                              }}
                              className="w-5 h-5 bg-slate-200 rounded text-xs font-bold flex items-center justify-center"
                            >
                              +
                            </button>
                            <button
                              onClick={() => {
                                const currentItems =
                                  tableOrders[selectedTable].items;
                                const updated = currentItems.filter(
                                  (i) => i.id !== item.id,
                                );
                                setTableOrders({
                                  ...tableOrders,
                                  [selectedTable]: { items: updated },
                                });
                              }}
                              className="text-red-500 text-xs font-bold px-1"
                            >
                              🗑
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t pt-3">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-slate-600">
                      Total:
                    </span>
                    <span className="text-base font-black text-slate-900">
                      ₹
                      {tableOrders[selectedTable]?.items?.reduce(
                        (sum, i) => sum + i.price * i.quantity,
                        0,
                      ) || 0}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedTable(null)}
                      className="flex-1 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-300"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => saveTableOrder(selectedTable)}
                      className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                    >
                      Save & Close
                    </button>
                  </div>
                  {tableOrders[selectedTable]?.items?.length > 0 && (
                    <button
                      onClick={() =>
                        printReceipt({
                          orderId: `TBL-${selectedTable}-PREVIEW`,
                          type: "Table Order",
                          tableNo: selectedTable,
                          date: new Date().toLocaleDateString(),
                          time: new Date().toLocaleTimeString(),
                          items: tableOrders[selectedTable].items,
                          totalAmount: tableOrders[selectedTable].items.reduce(
                            (sum, i) => sum + i.price * i.quantity,
                            0,
                          ),
                        })
                      }
                      className="w-full mt-2 py-1.5 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold hover:bg-amber-400"
                    >
                      🖨 Print Bill / Receipt
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
