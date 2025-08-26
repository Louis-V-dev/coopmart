# Images Directory

Place your image assets here for the Co.op Mart Smart Booth landing page.

## Current Structure:

```
images/
├── logo.png
└── README.md
```

## File Formats:
- **PNG**: For logos, icons, and images with transparency
- **JPG**: For photographs and complex images
- **SVG**: For scalable icons and graphics
- **WebP**: For optimized web images

## Usage in Components:
```typescript
// Example usage in components
import Image from 'next/image'

<Image 
  src="/assets/images/logo.png"
  alt="CM Co.op Mart Logo"
  width={40}
  height={40}
/>

// Or using regular img tag
<img 
  src="/assets/images/logo.png" 
  alt="CM Co.op Mart Logo" 
  className="w-10 h-10 object-contain"
/>
``` 