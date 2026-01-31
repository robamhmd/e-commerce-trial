import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import {
  faBars,
  faCartArrowDown,
  faChevronDown,
  faMagnifyingGlass,
  faPerson,
  faPhone,
  faRightFromBracket,
  fas,
} from '@fortawesome/free-solid-svg-icons'

import {
  faEnvelope,
  faHeart,
  faIdCard,
  far,
  faUser,
} from '@fortawesome/free-regular-svg-icons'

import { fab } from '@fortawesome/free-brands-svg-icons'
import Link from 'next/link'

import freshcartlogo from '../../assets/images/freshcart-logo.svg'
import WishlistPage from '@/app/(platform)/Wishlist/page'

library.add(fas, far, fab)

export default function Navbar() {
  return (
    <>
      <header>
        <div className="contaner">
          {/* ========== TOP BAR ========== */}
          <div>
            <ul>
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <a href="tel:+01272994400">+01272994400</a>
              </li>

              <li>
                <a href="mailto:contact@freshcart.com">
                  contact@freshcart.com
                </a>
                <FontAwesomeIcon icon={faEnvelope} />
              </li>
            </ul>

            <ul>
              <li>
                <Link href="/track-order">Track Order</Link>
              </li>

              <li>
                <Link href="/about">About</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>

              <li>
                <select>
                  <option>EGP</option>
                  <option>SAR</option>
                  <option>USD</option>
                </select>
              </li>

              <li>
                <select>
                  <option>Arabic</option>
                  <option>English</option>
                </select>
              </li>
            </ul>
          </div>

          {/* ========== MAIN NAV ========== */}
          <nav>
            <h1>
              <Link href="/">
                <img
                  src={freshcartlogo}
                  alt="FreshCart Logo"
                />
              </Link>
            </h1>

            <search>
              <input type="text" />
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </search>

            <ul>
              <li>
                <Link href="/wishlist">
                  <FontAwesomeIcon icon={faHeart} />
                  <span>Wishlist</span>
                </Link>
              </li>

              <li>
                <Link href="/cart">
                  <FontAwesomeIcon icon={faCartArrowDown} />
                  <span>Cart</span>
                </Link>
              </li>

              <li>
                <Link href="/profile">
                  <FontAwesomeIcon icon={faPerson} />
                  <span>Profile</span>
                </Link>
              </li>

              <li>
                <Link href="/signup">
                  <FontAwesomeIcon icon={faUser} />
                  <span>Sign Up</span>
                </Link>
              </li>

              <li>
                <Link href="/login">
                  <FontAwesomeIcon icon={faIdCard} />
                  <span>Login</span>
                </Link>
              </li>

              <li>
                <FontAwesomeIcon icon={faRightFromBracket} />
                <span>Logout</span>
              </li>
            </ul>
          </nav>
        </div>

        {/* ========== BOTTOM NAV ========== */}
        <nav>
          <div className="container">
            <button>
              <FontAwesomeIcon icon={faBars} />
              <span>All Categories</span>
              <FontAwesomeIcon icon={faChevronDown} />
            </button>

            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>

              <li>
                <Link href="/recently-added">
                  Recently Added
                </Link>
              </li>

              <li>
                <Link href="/featured-products">
                  Featured Products
                </Link>
              </li>

              <li>
                <Link href="/offers">Offers</Link>
              </li>

              <li>
                <Link href="/brands">Brands</Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  )
}
