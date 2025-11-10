import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@components/layout/Layout';

// Pages
import { Home } from '@pages/Home';
import { Collections } from '@pages/Collections';
import { CollectionView } from '@pages/CollectionView';
import { Products } from '@pages/Products';
import { Product } from '@pages/Product';
import { Cart } from '@pages/Cart';
import { Checkout } from '@pages/Checkout';
import { Orders } from '@pages/Orders';
import { Wishlist } from '@pages/Wishlist';
import { Compare } from '@pages/Compare';
import { FlashSale } from '@pages/FlashSale';
import { Search } from '@pages/Search';
import { About } from '@pages/About';
import { Contact } from '@pages/Contact';
import { Policy } from '@pages/Policy';
import { NotFound } from '@pages/NotFound';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: 'collections',
          element: <Collections />,
        },
        {
          path: 'collections/:handle',
          element: <CollectionView />,
        },
        {
          path: 'products',
          element: <Products />,
        },
        {
          path: 'products/:slug',
          element: <Product />,
        },
        {
          path: 'cart',
          element: <Cart />,
        },
        {
          path: 'checkout',
          element: <Checkout />,
        },
        {
          path: 'orders',
          element: <Orders />,
        },
        {
          path: 'wishlist',
          element: <Wishlist />,
        },
        {
          path: 'compare',
          element: <Compare />,
        },
        {
          path: 'flash-sale',
          element: <FlashSale />,
        },
        {
          path: 'search',
          element: <Search />,
        },
        {
          path: 'about',
          element: <About />,
        },
        {
          path: 'contact',
          element: <Contact />,
        },
        {
          path: 'policies/:page',
          element: <Policy />,
        },
        {
          path: '*',
          element: <NotFound />,
        },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);
