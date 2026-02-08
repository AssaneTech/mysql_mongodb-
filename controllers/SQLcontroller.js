const db = require("../config/mysqlDB");

// CREATE
exports.createProduct = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql =
    "INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, price, category, inStock ?? true], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({ id: result.insertId, name, price, category, inStock });
  });
};

// READ ALL
exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(rows);
  });
};

// READ ONE
exports.getProductById = (req, res) => {
  db.query(
    "SELECT * FROM products WHERE id = ?",
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      if (rows.length === 0)
        return res.status(404).json({ message: "Not found" });

      res.json(rows[0]);
    }
  );
};

// UPDATE
exports.updateProduct = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const sql =
    "UPDATE products SET name=?, price=?, category=?, inStock=? WHERE id=?";

  db.query(
    sql,
    [name, price, category, inStock, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Not found" });

      res.json({ message: "Updated successfully" });
    }
  );
};

// DELETE
exports.deleteProduct = (req, res) => {
  db.query(
    "DELETE FROM products WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Not found" });

      res.json({ message: "Deleted successfully" });
    }
  );
};
