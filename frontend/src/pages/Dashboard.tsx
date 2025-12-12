import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaPlus } from "react-icons/fa";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(ArcElement, Tooltip, Legend);

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  currency: string;
  date: string;
};

type UserProfile = {
  id: number;
  email: string;
  created_at: string;
  preferred_currency: string;
};

const ProfileIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    width={16}
    height={16}
  >
    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
  </svg>
);

const DashboardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={16}
    height={16}
  >
    <path
      fillRule="evenodd"
      d="M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z"
      clipRule="evenodd"
    />
  </svg>
);

const BanknotesIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={16}
    height={16}
  >
    <path d="M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
    <path
      fillRule="evenodd"
      d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 14.625v-9.75ZM8.25 9.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM18.75 9a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V9.75a.75.75 0 0 0-.75-.75h-.008ZM4.5 9.75A.75.75 0 0 1 5.25 9h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75Z"
      clipRule="evenodd"
    />
    <path d="M2.25 18a.75.75 0 0 0 0 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 0 0-.75-.75H2.25Z" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={16}
    height={16}
  >
    <path
      fillRule="evenodd"
      d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
      clipRule="evenodd"
    />
  </svg>
);





export default function Dashboard() {
  const navigate = useNavigate();

  const [active, setActive] = useState<
    "profile" | "overview" | "transactions" | "settings"
  >("overview");

  const [dark, setDark] = useState(true);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [category, setCategory] = useState("");
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    if (user?.preferred_currency) {
      setCurrency(user.preferred_currency);
    }
  }, [user]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
  }, [dark]);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    fetch("http://localhost:8000/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  async function loadExpenses() {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    const res = await fetch("http://localhost:8000/expenses/", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const data = await res.json();
      setExpenses(data);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, []);

  const openAddModal = () => {
    setEditing(null);
    setTitle("");
    setAmount(0);
    setCategory("");
    setCurrency("USD");
    setShowModal(true);
  };

  const openEditModal = (expense: Expense) => {
    setEditing(expense);
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setCurrency(expense.currency);
    setShowModal(true);
  };

  async function saveExpense() {
    const token = localStorage.getItem("access_token");
    if (!token || !title || !amount) return;

    const payload: any = {
      title,
      amount,
      category,
      currency,
    };

    if (!editing) {
      payload.date = new Date().toISOString().split("T")[0];
    }

    const url = editing
      ? `http://localhost:8000/expenses/${editing.id}`
      : "http://localhost:8000/expenses/";

    const method = editing ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    setShowModal(false);
    loadExpenses();
  }

  async function deleteExpense(id: number) {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    await fetch(`http://localhost:8000/expenses/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadExpenses();
  }

  function logout() {
    localStorage.removeItem("access_token");
    navigate("/");
  }

  async function deleteAccount() {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    const yes = window.confirm(
      "Are you sure you want to permanently delete your account?\nThis cannot be undone."
    );
    if (!yes) return;

    await fetch("http://localhost:8000/auth/delete", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    localStorage.removeItem("access_token");
    navigate("/");
  }

  const formattedJoinDate =
    user?.created_at
      ? new Date(user.created_at).toLocaleString("en-US", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "—";

  return (
    <div className="layout">
      <aside className="sidebar" style={{ 
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease'
      }}>
        <h2>Expense Tracker</h2>

        <nav style={{ marginTop: "2rem" }}>
          {[
            ["overview", <><DashboardIcon /><span>Overview</span></>],
            ["transactions", <><BanknotesIcon /><span>Transactions</span></>],
            ["profile", <><ProfileIcon /><span>Profile</span></>],
            ["settings", <><SettingsIcon /><span>Settings</span></>],
          ].map(([key, label]) => (
            <div
              key={key}
              onClick={() => setActive(key as any)}
              className={active === key ? "nav-active" : "nav-item"}
            >
              {label}
            </div>
          ))}
        </nav>
      </aside>

      <main style={{ flex: 1, padding: "2rem" }}>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'fixed',
            top: '1.5rem',
            left: sidebarOpen ? '275px' : '1.5rem',
            zIndex: 1000,
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            border: 'none',
            borderRadius: '12px',
            padding: '0.75rem 1rem',
            color: 'white',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            {sidebarOpen ? (
              <>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            )}
          </svg>
          {sidebarOpen ? 'Hide' : 'Menu'}
        </button>

        <div style={{ marginTop: '4rem' }}>
        {active === "profile" && (
          <>
            <h1>Profile</h1>
            <div className="card" style={{ maxWidth: "400px" }}>
              <h2>👤 User Information</h2>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Member since:</strong> {formattedJoinDate}</p>

              <div>
                <strong>Preferred currency:</strong>
                <select
                  className="fancy-select"
                  value={user?.preferred_currency || "USD"}
                  onChange={async (e) => {
                    const token = localStorage.getItem("access_token");
                    if (!token) return;

                    const res = await fetch("http://localhost:8000/auth/me", {
                      method: "PUT",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        preferred_currency: e.target.value,
                      }),
                    });

                    if (res.ok) {
                      const updated = await res.json();
                      setUser(updated);
                    }
                  }}
                  style={{ marginTop: "6px" }}
                >
                  <option value="USD">USD – US Dollar</option>
                  <option value="EUR">EUR – Euro</option>
                  <option value="GBP">GBP – British Pound</option>
                  <option value="JOD">JOD – Jordanian Dinar</option>
                </select>
              </div>
            </div>
          </>
        )}

        {active === "overview" && (
          <>
            <h1>Dashboard</h1>
            <p>Track your spending journey 💸</p>

            <button className="add-expense-btn" onClick={openAddModal}>
              <FaPlus /> Add Expense
            </button>

            {expenses.map((e) => (
              <div key={e.id} className="expense-row">
                <div>
                  <strong>{e.title}</strong>
                  <p className="muted">{e.category}</p>
                </div>

                <div className="right">
                  <span className="amount">
                    {e.currency} {e.amount}
                  </span>
                  <br />

                  <button
                    className="btn ghost"
                    style={{ marginTop: "6px", marginRight: "8px" }}
                    onClick={() => openEditModal(e)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="btn ghost"
                    style={{ marginTop: "6px", color: "red" }}
                    onClick={() => deleteExpense(e.id)}
                  >
                    ❌ Delete
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {active === "transactions" && (
          <>
            <h1>Transactions</h1>
            <p>Visual breakdown of your expenses 📊</p>

            {expenses.length > 0 ? (
              <>
                <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", marginTop: "2rem" }}>
                  <div className="card" style={{ flex: "1", minWidth: "400px", maxWidth: "500px" }}>
                    <h2>📊 Expense Distribution</h2>
                    <Pie
                      data={{
                        labels: expenses.map((e) => e.category),
                        datasets: [
                          {
                            data: expenses.map((e) => e.amount),
                            backgroundColor: [
                              "#22c55e",
                              "#3b82f6",
                              "#f97316",
                              "#e11d48",
                              "#8b5cf6",
                              "#ec4899",
                              "#14b8a6",
                              "#f59e0b",
                            ],
                            borderColor: "rgba(0, 0, 0, 0.8)",
                            borderWidth: 2,
                          },
                        ],
                      }}
                      options={{
                        responsive: true,
                        plugins: {
                          legend: {
                            position: "bottom",
                            labels: {
                              color: "#e5e7eb",
                              padding: 15,
                              font: {
                                size: 13,
                                weight: "500",
                              },
                            },
                          },
                          tooltip: {
                            backgroundColor: "rgba(17, 24, 39, 0.95)",
                            titleColor: "#22c55e",
                            bodyColor: "#e5e7eb",
                            borderColor: "#22c55e",
                            borderWidth: 1,
                            padding: 12,
                            displayColors: true,
                            callbacks: {
                              label: function(context) {
                                const label = context.label || "";
                                const value = context.parsed || 0;
                                const currency = expenses[context.dataIndex]?.currency || "USD";
                                return ` ${label}: ${currency} ${value.toFixed(2)}`;
                              },
                            },
                          },
                        },
                      }}
                    />
                  </div>

                  <div className="card" style={{ flex: "1", minWidth: "300px", maxWidth: "400px" }}>
                    <h2>💰 Summary</h2>
                    <div style={{ marginTop: "1.5rem" }}>
                      <div style={{ marginBottom: "1.5rem" }}>
                        <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
                          Total Expenses
                        </p>
                        <p style={{ fontSize: "2rem", fontWeight: "700", color: "#22c55e", textShadow: "0 0 20px rgba(34, 197, 94, 0.3)" }}>
                          {expenses.length > 0 && expenses[0].currency} {expenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}
                        </p>
                      </div>

                      <div style={{ marginBottom: "1.5rem" }}>
                        <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
                          Number of Transactions
                        </p>
                        <p style={{ fontSize: "1.8rem", fontWeight: "700", color: "#3b82f6" }}>
                          {expenses.length}
                        </p>
                      </div>

                      <div style={{ marginBottom: "1.5rem" }}>
                        <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
                          Categories
                        </p>
                        <p style={{ fontSize: "1.8rem", fontWeight: "700", color: "#f97316" }}>
                          {new Set(expenses.map(e => e.category)).size}
                        </p>
                      </div>

                      <div>
                        <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
                          Average per Transaction
                        </p>
                        <p style={{ fontSize: "1.5rem", fontWeight: "700", color: "#e11d48" }}>
                          {expenses.length > 0 && expenses[0].currency} {(expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card" style={{ marginTop: "2rem", maxWidth: "920px" }}>
                  <h2>📋 Category Breakdown</h2>
                  <div style={{ marginTop: "1.5rem" }}>
                    {Array.from(new Set(expenses.map(e => e.category))).map((category, idx) => {
                      const categoryExpenses = expenses.filter(e => e.category === category);
                      const total = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
                      const percentage = (total / expenses.reduce((sum, e) => sum + e.amount, 0) * 100).toFixed(1);
                      
                      return (
                        <div key={idx} style={{ marginBottom: "1.5rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                            <span style={{ fontWeight: "600", fontSize: "1rem" }}>{category || "Uncategorized"}</span>
                            <span style={{ color: "#22c55e", fontWeight: "700" }}>
                              {categoryExpenses[0]?.currency || "USD"} {total.toFixed(2)} ({percentage}%)
                            </span>
                          </div>
                          <div style={{ 
                            width: "100%", 
                            height: "8px", 
                            background: "rgba(255,255,255,0.1)", 
                            borderRadius: "10px",
                            overflow: "hidden"
                          }}>
                            <div style={{ 
                              width: `${percentage}%`, 
                              height: "100%", 
                              background: `linear-gradient(90deg, #22c55e, #16a34a)`,
                              borderRadius: "10px",
                              transition: "width 0.5s ease"
                            }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="card" style={{ maxWidth: "500px", textAlign: "center", padding: "3rem" }}>
                <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</p>
                <h2>No transactions yet</h2>
                <p style={{ color: "rgba(255,255,255,0.6)", marginTop: "1rem" }}>
                  Add your first expense to see analytics here
                </p>
              </div>
            )}
          </>
        )}

        {active === "settings" && (
          <>
            <h1>Settings</h1>

            <div className="card" style={{ maxWidth: "420px" }}>
              <button
                onClick={() => setDark(!dark)}
                className="btn ghost"
                style={{ width: "100%" }}
              >
                {dark ? <FaSun /> : <FaMoon />} Appearance
              </button>

              <button
                className="btn ghost"
                style={{ marginTop: "10px", color: "red", width: "100%" }}
                onClick={deleteAccount}
              >
                Delete Account
              </button>

              <button
                className="btn primary"
                style={{ marginTop: "10px", width: "100%" }}
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </>
        )}

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h2>{editing ? "Edit Expense" : "Add Expense"}</h2>

              <input
                type="text"
                placeholder="Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                type="number"
                placeholder="Amount..."
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />

              <input
                type="text"
                placeholder="Category..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />

              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="USD">USD – US Dollar</option>
                <option value="EUR">EUR – Euro</option>
                <option value="GBP">GBP – British Pound</option>
                <option value="JOD">JOD – Jordanian Dinar</option>
              </select>

              <div className="modal-actions">
                <button className="btn ghost" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn primary" onClick={saveExpense}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </main>
    </div>
  );
}