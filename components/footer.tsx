import { Button } from "components/ui/button"
import { Input } from "components/ui/input"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-white text-muted-foreground">
      <div className="mx-auto max-w-container-md px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Newsletter</h3>
            <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="space-y-2 sm:max-w-md">
              <Input type="email" placeholder="Enter your email" aria-label="Email for newsletter" />
              <Button
                type="submit"
                className="w-full transition-[transform,background] duration-200 hover:bg-black/85 active:scale-[0.99]"
              >
                Subscribe
              </Button>
            </div>
          </div>
          <div className="flex justify-center gap-24 sm:justify-end">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/search" className="transition-colors hover:text-gray-700" prefetch={false}>
                    All Products
                  </Link>
                </li>
                <li>
                  <Link href="/category/electronics" className="transition-colors hover:text-gray-700" prefetch={false}>
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link href="/category/fashion" className="transition-colors hover:text-gray-700" prefetch={false}>
                    Fashion
                  </Link>
                </li>
                <li>
                  <Link href="/category/sports-and-outdoors" className="transition-colors hover:text-gray-700" prefetch={false}>
                  Sports &amp; Outdoors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Support</h3>
              <ul className="space-y-2">
                <li>
                  <a href="mailto:saurabh100chaudhari@gmail.com" className="transition-colors hover:text-gray-700">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Saurabh-Chaudhari-18" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gray-700">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-muted-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <div className="flex space-x-4">
              <a
                href="https://github.com/Saurabh-Chaudhari-18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label="GitHub"
              >
                <GithubIcon className="size-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/saurabh-chaudhari18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="size-6" />
              </a>
            </div>
            <div className="text-sm">© {new Date().getFullYear()} Véloura Commerce · Crafted by Saurabh Chaudhari.</div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
