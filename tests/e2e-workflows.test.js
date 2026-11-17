import test from 'node:test'
import assert from 'node:assert'
import { spawn } from 'node:child_process'
import puppeteer from 'puppeteer-core'

const FRONTEND_PORT = 5183
const FRONTEND_URL = `http://localhost:${FRONTEND_PORT}`

async function startServer() {
  const proc = spawn('npx', ['vite', 'preview', '--port', String(FRONTEND_PORT), '--host'], {
    cwd: '/home/arc/Documents/Web-Projects/PM SETU/Frontend',
    stdio: 'pipe',
    env: { ...process.env },
  })
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`${FRONTEND_URL}/`)
      if (res.ok) return proc
    } catch (e) {}
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('Frontend server did not start')
}

async function newPage(browser) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 })
  return page
}

test('E2E Critical Workflows', async (t) => {
  const serverProc = await startServer()
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  })

  try {
    // 1. Public user opens the homepage
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/`, { waitUntil: 'networkidle2', timeout: 15000 })
        const title = await page.title()
        assert.ok(title.includes('PM SETU'), `Expected PM SETU in title, got: ${title}`)
        const headers = await page.$$('.gov-header')
        assert.ok(headers.length > 0, 'Government header not found')
        console.log('  ✔ 1. Public user opens the homepage')
      } finally {
        await page.close()
      }
    }

    // 2. User browses clusters page
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/clusters`, { waitUntil: 'networkidle2', timeout: 15000 })
        const heading = await page.$eval('h1', el => el.textContent)
        assert.ok(heading.includes('Cluster'), `Expected cluster heading, got: ${heading}`)
        console.log('  ✔ 2. User browses clusters page')
      } finally {
        await page.close()
      }
    }

    // 3. User uses search page
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/search`, { waitUntil: 'networkidle2', timeout: 15000 })
        const inputs = await page.$$('input[type="search"]')
        assert.ok(inputs.length > 0, 'Search input not found')
        console.log('  ✔ 3. User uses search page')
      } finally {
        await page.close()
      }
    }

    // 4. Login page loads with form
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/login`, { waitUntil: 'networkidle2', timeout: 15000 })
        const userInputs = await page.$$('input[name="username"]')
        const passInputs = await page.$$('input[name="password"]')
        assert.ok(userInputs.length > 0, 'Username input not found')
        assert.ok(passInputs.length > 0, 'Password input not found')
        console.log('  ✔ 4. Login page loads with form')
      } finally {
        await page.close()
      }
    }

    // 5. Contact page loads with form
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/contact`, { waitUntil: 'networkidle2', timeout: 15000 })
        const forms = await page.$$('form')
        assert.ok(forms.length > 0, 'Contact form not found')
        console.log('  ✔ 5. Contact page loads with form')
      } finally {
        await page.close()
      }
    }

    // 6. Dashboard page loads
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/dashboard`, { waitUntil: 'networkidle2', timeout: 15000 })
        const heading = await page.$eval('h1', el => el.textContent)
        assert.ok(heading.includes('Dashboard'), `Expected dashboard heading, got: ${heading}`)
        console.log('  ✔ 6. Dashboard page loads')
      } finally {
        await page.close()
      }
    }

    // 7. Protected route redirects unauthenticated user
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/admin`, { waitUntil: 'networkidle2', timeout: 15000 })
        const url = page.url()
        assert.ok(url.includes('/login') || url.includes('/official'), `Expected redirect to login, got: ${url}`)
        console.log('  ✔ 7. Protected route redirects unauthenticated user')
      } finally {
        await page.close()
      }
    }

    // 8. Mobile navigation drawer opens
    {
      const page = await newPage(browser)
      try {
        await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1 })
        await page.goto(`${FRONTEND_URL}/`, { waitUntil: 'networkidle2', timeout: 15000 })
        const toggles = await page.$$('.main-nav__menu-toggle')
        assert.ok(toggles.length > 0, 'Mobile menu toggle not found')
        await toggles[0].click()
        const navLists = await page.$$('.main-nav__list.is-open')
        assert.ok(navLists.length > 0, 'Mobile nav drawer did not open')
        console.log('  ✔ 8. Mobile navigation drawer opens')
      } finally {
        await page.close()
      }
    }

    // 9. Language switcher is present
    {
      const page = await newPage(browser)
      try {
        await page.goto(`${FRONTEND_URL}/`, { waitUntil: 'networkidle2', timeout: 15000 })
        const selectors = await page.$$('#utility-language')
        assert.ok(selectors.length > 0, 'Language selector not found')
        const options = await page.$$('#utility-language option')
        assert.ok(options.length >= 2, 'Language options not found')
        console.log('  ✔ 9. Language switcher is present with options')
      } finally {
        await page.close()
      }
    }

    // 10. No horizontal overflow at 320px mobile viewport
    {
      const page = await newPage(browser)
      try {
        await page.setViewport({ width: 320, height: 568, deviceScaleFactor: 1 })
        await page.goto(`${FRONTEND_URL}/clusters`, { waitUntil: 'networkidle2', timeout: 15000 })
        const overflow = await page.evaluate(() => {
          const body = document.body
          const html = document.documentElement
          const contentWidth = Math.max(
            body.scrollWidth, body.offsetWidth,
            html.clientWidth, html.scrollWidth, html.offsetWidth
          )
          return contentWidth > window.innerWidth
        })
        assert.ok(!overflow, 'Horizontal overflow detected at 320px')
        console.log('  ✔ 10. No horizontal overflow at 320px mobile viewport')
      } finally {
        await page.close()
      }
    }

  } finally {
    await browser.close()
    serverProc.kill()
  }
})
