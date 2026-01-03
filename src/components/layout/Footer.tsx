export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-gray-600">
          &copy; {new Date().getFullYear()} BlueShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}