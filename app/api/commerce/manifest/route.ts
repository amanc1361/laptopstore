export function GET() {
  return Response.json({
    manifest: {
      id: 'select-laptop',
      version: '1.0.0',
      label: 'Select Laptop',
      contract_version: 1,
      inherits: 'commerce:v1',
      sections: [],
    },
    sections: ['hero', 'product-grid', 'product-main', 'text', 'specifications'],
  });
}
