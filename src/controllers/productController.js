export const getProducts = async (req, res) => {
  try {
    const filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    const products = await Product.find(filter);

    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);

    res.status(500).json({
      error: 'Server error',
    });
  }
};