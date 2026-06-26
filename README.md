```markdown
# Zod Validation Mastery

A comprehensive repository demonstrating my learning journey, implementation patterns, and mastery of **Zod**—the TypeScript-first schema declaration and validation library. 

This project showcases how to eliminate "any" types, build robust runtime data validation, and achieve strict type safety from the API layer down to the application logic.

## 🚀 Features & Concepts Explanaged

* **Primitives & Complex Schemas:** Validation of strings, numbers, booleans, objects, arrays, and enums.
* **TypeScript Inferred Types:** Leveraging `z.infer<typeof schema>` to keep schemas and TypeScript interfaces perfectly in sync without duplication.
* **Advanced Validations:** Custom refinements using `.refine()` and `.superRefine()` for complex, multi-field conditional logic.
* **Data Transformation:** Utilizing `.transform()` to sanitize, cast, and normalize data during the parsing phase.
* **Error Handling:** Customizing error messages and formatting Zod structural issues into clean, readable API responses.

## 🛠️ Code Snippets & Use Cases

### 1. User Registration Schema (With Refinements & Transformations)

Demonstrates strict password matching and automatic string trimming/casing.

```typescript
import { z } from 'zod';

export const userSignUpSchema = z.object({
  username: z.string().min(3).max(20).trim(),
  email: z.string().email({ message: "Invalid email address" }).toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Infer the TypeScript type from the schema automatically
export type UserSignUpInput = z.infer<typeof userSignUpSchema>;

```

### 2. Request Body Validation Middleware

An enterprise-ready pattern for catching validation errors before they hit your controllers.

```typescript
import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

export const validateRequest = (schema: AnyZodObject) => 
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          status: 'fail',
          errors: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
        return;
      }
      res.status(500).json({ message: "Internal server error" });
    }
  };

```

---

## 🚦 Getting Started

### Prerequisites

* Node.js (v18+ recommended)
* npm / yarn / pnpm

### Installation

1. Clone the repository:
```bash
git clone [https://github.com/Mwesigye-Nicholas/zod_validation]
cd zod_validation

```


2. Install dependencies:
```bash
npm install

```


3. Run the validation scripts:
```bash
npm run dev

```



---

## 🎯 Takeaways & Best Practices Learned

1. **Don't Trust the Network:** Always assume incoming data (API payloads, environment variables, webhooks) is unsafe. Use `.parse()` or `.safeParse()` at the outermost boundaries of the application.
2. **Single Source of Truth:** Let Zod drive your TypeScript types using `z.infer`. This completely eliminates stale type definitions when APIs change.
3. **Fail Early:** Use `safeParse` for non-blocking validations and `parse` when an invalid state should explicitly halt execution flow.

```

```