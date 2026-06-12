import { useState } from 'react';
import {
  Box, Typography, Tabs, Tab, Paper, Table, TableBody, TableCell, TableHead,
  TableRow, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Chip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation,
  useDeleteProductMutation,
} from '../features/products/productApi';
import { useGetCategoriesQuery } from '../features/products/categoryApi';
import {
  useGetAllOrdersQuery, useUpdateOrderStatusMutation,
} from '../features/orders/orderApi';
import Loader from '../components/Loader';

const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
const emptyProduct = { name: '', price: '', stock: '', categoryId: '', imageUrl: '', description: '' };

function ProductDialog({ open, onClose, initial, categories }) {
  const [form, setForm] = useState(initial || emptyProduct);
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const isEdit = Boolean(initial?.id);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSave = async () => {
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock) || 0,
      categoryId: form.categoryId || null,
    };
    if (isEdit) await updateProduct({ id: initial.id, ...payload });
    else await createProduct(payload);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? 'Edit product' : 'New product'}</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="dense" label="Name" name="name" value={form.name} onChange={onChange} />
        <TextField fullWidth margin="dense" label="Price" name="price" type="number" value={form.price} onChange={onChange} />
        <TextField fullWidth margin="dense" label="Stock" name="stock" type="number" value={form.stock} onChange={onChange} />
        <TextField select fullWidth margin="dense" label="Category" name="categoryId" value={form.categoryId} onChange={onChange}>
          <MenuItem value="">None</MenuItem>
          {categories?.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
        </TextField>
        <TextField fullWidth margin="dense" label="Image URL" name="imageUrl" value={form.imageUrl} onChange={onChange} />
        <TextField fullWidth margin="dense" label="Description" name="description" multiline rows={2} value={form.description} onChange={onChange} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={onSave}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

function ProductsTab() {
  const { data, isLoading } = useGetProductsQuery({ limit: 100 });
  const { data: categories } = useGetCategoriesQuery();
  const [deleteProduct] = useDeleteProductMutation();
  const [dialog, setDialog] = useState({ open: false, product: null });

  if (isLoading) return <Loader />;

  return (
    <Box>
      <Button variant="contained" sx={{ mb: 2 }} onClick={() => setDialog({ open: true, product: null })}>
        Add product
      </Button>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Stock</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data?.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell align="right">${Number(p.price).toFixed(2)}</TableCell>
                <TableCell align="right">{p.stock}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => setDialog({ open: true, product: p })}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => deleteProduct(p.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
      {dialog.open && (
        <ProductDialog
          open={dialog.open}
          initial={dialog.product}
          categories={categories?.data}
          onClose={() => setDialog({ open: false, product: null })}
        />
      )}
    </Box>
  );
}

function OrdersTab() {
  const { data, isLoading } = useGetAllOrdersQuery();
  const [updateStatus] = useUpdateOrderStatusMutation();

  if (isLoading) return <Loader />;

  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order</TableCell>
            <TableCell>User</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.data?.map((o) => (
            <TableRow key={o.id}>
              <TableCell>#{o.id}</TableCell>
              <TableCell>{o.userId}</TableCell>
              <TableCell align="right">${Number(o.totalAmount).toFixed(2)}</TableCell>
              <TableCell>
                <TextField
                  select size="small" value={o.status}
                  onChange={(e) => updateStatus({ id: o.id, status: e.target.value })}
                >
                  {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </TextField>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default function AdminDashboardPage() {
  const [tab, setTab] = useState(0);
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Admin Dashboard <Chip label="admin" size="small" color="secondary" />
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Products" />
        <Tab label="Orders" />
      </Tabs>
      {tab === 0 ? <ProductsTab /> : <OrdersTab />}
    </Box>
  );
}
