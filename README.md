This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Docs
1. Search URL Sync
![Search URL Sync](docs/search-url-sync.gif)

2. Optimistic Update
![Optimistic Update](docs/optimistic-update.gif)

3. Array Validation
![Array Validation](docs/array-validation.gif)

4. fragile-condition
![fragile-condition](docs/fragile-condition.gif)

## Technical Rationale & Architecture Questions

1. **Race Condition Handling**: How did you handle potential race conditions when a user types rapidly into the search input while asynchronous API requests are in flight?

>Dengan Menerapkan debounce seharusnya sudah cukup untuk menjaga terjadi multiple call API karena API yang terpanggil adalah yang terakhir saja. Ada Opsi untuk menambahkan disabled saat API sudah terpanggil tetapi itu dapat merusak user experience

2. **State Distribution Boundaries**: What was your architectural reasoning for separating state between Redux Toolkit, API Cache, and React Hook Form?

> Untuk case list saya menggunakan RTK Query dikarenakan sudah ada cache dan handling loading dan errornya. dan `filter` sebagai params list saya simpan di RTK agar memudahkan setting filter dari component mana saja tanpa perlu setup props drilling. 

>Untuk di penerapan form create saya menggunakan react-hook-form untuk handling di formnya, seperti handle error per field dan sebagainya, lalu untuk data yang sudah di validasi dari react-hook-form akan di simpan ke RTK persist, agar saat user ingin melanjutkan. dan data dari RTK dijadikan default value untuk react-hook-form.

3. **Re-render Optimization**: What specific techniques or React patterns did you apply to prevent unnecessary re-renders in the dynamic SKU variations field array (useFieldArray)?

> Dengan cara set mode ke `onBlur`, jadi tidak ada re-render per ketikan, dan set `key` component per item dengan `field.id`. jadi seharusnya re-render terjadi jika user keluar dari focus input dan saat user tekan button "ADD"

4. Resilience Strategy: How did you implement state rollback for optimistic updates when API calls fail?

> Dengan cara membuat draft perubahan terlebih dahulu setelah itu menunggu response API dengan try catch dengan `queryFulfilled`, jika terjadi kegagalan maka akan masuk ke catch dan mengembalikan value kembali dengan `undo()`


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# test_frontend-ifg
