# CheFu UI

Shared React UI primitives for CheFu products.

## Install

```bash
npm install https://codeload.github.com/CheFu-code/CheFu-UI/tar.gz/refs/heads/main
```

## User Dropdown

```tsx
import { CheFuUserDropdown } from "@chefu/ui";

export function AccountMenu() {
  return (
    <CheFuUserDropdown
      accountHref="https://myaccount.chefuinc.com/account"
      onSignOut={() => console.log("sign out")}
      user={{
        displayName: "Kurisani Maluleke",
        email: "kurisanim2@gmail.com",
      }}
      variant="cyan"
    />
  );
}
```

The package keeps auth behavior in each app. It only renders the shared UI surface and calls the handlers passed by the host application.
