const API_URL = 'https://pharmanest.onrender.com';

// ✅ Fetch all products
export async function getAllProducts() {
  try {
    const res = await fetch(`${API_URL}/products`, {
      method: 'GET',
      headers: {
        "Content-Type": 'application/json',
        token: JSON.parse(localStorage.getItem('user'))?.token // Safe check for token
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error; // Or handle as necessary (e.g., showing a toast/notification)
  }
}

// ✅ Alias so you can use getProducts() in components
export async function getProducts() {
  return await getAllProducts();
}

// ✅ Add new product
export async function addProduct(product) {
  try {
    const res = await fetch(`${API_URL}/add-product`, {
      method: 'POST',
      headers: {
        "Content-Type": 'application/json',
        token: JSON.parse(localStorage.getItem('user'))?.token
      },
      body: JSON.stringify(product)
    });

    if (!res.ok) {
      throw new Error('Failed to add product');
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
}

// ✅ Get single product by ID
export async function getSingleProduct(id) {
  try {
    const res = await fetch(`${API_URL}/product/${id}`, {
      method: 'GET',
      headers: {
        "Content-Type": 'application/json',
        token: JSON.parse(localStorage.getItem('user'))?.token
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch product');
    }

    const data = await res.json();
    return data.product;
  } catch (error) {
    console.error('Error fetching single product:', error);
    throw error;
  }
}

// ✅ Update product by ID
export async function updateProduct(id, productData) {
  try {
    const res = await fetch(`${API_URL}/edit/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": 'application/json',
        token: JSON.parse(localStorage.getItem('user'))?.token
      },
      body: JSON.stringify(productData)
    });

    if (!res.ok) {
      throw new Error('Failed to update product');
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

// ✅ Delete product by ID
export async function deleteProduct(productId) {
  try {
    const res = await fetch(`${API_URL}/delete/${productId}`, {
      method: 'DELETE',
      headers: {
        "Content-Type": 'application/json',
        token: JSON.parse(localStorage.getItem('user'))?.token
      }
    });

    if (!res.ok) {
      throw new Error('Failed to delete product');
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}