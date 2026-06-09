// import PageHeader from "../components/PageHeader";

function Settings() {
  return (
    <div>

      <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-2xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <div className="mb-3 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
              ⚙ System Settings
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight">
              Settings
            </h1>

            <p className="mt-3 max-w-2xl text-gray-300">
              Configure company information, booking defaults,
              notifications and operational preferences.
            </p>
          </div>

          <div className="flex gap-4">

            <div className="rounded-2xl bg-white/10 px-5 py-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Company
              </p>

              <h3 className="mt-2 text-xl font-bold text-yellow-400">
                Get Me Cab
              </h3>
            </div>

            <div className="rounded-2xl bg-white/10 px-5 py-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Status
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-400">
                Active
              </h3>
            </div>

          </div>

        </div>
      </div>
      {/* <PageHeader
        title="Settings"
        description="Manage company and system settings"
      /> */}


      {/* Settings Overview */}

      <div className="mb-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">


        <div className="cursor-pointer overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:border-yellow-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💰</span>

            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Currency
            </p>
          </div>

          <h3 className="mt-3 text-3xl font-bold text-gray-900">
            INR
          </h3>

          <p className="mt-2 text-sm text-green-600">
            Default billing currency
          </p>
        </div>


        <div className="cursor-pointer overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:border-yellow-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌏</span>

            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Timezone
            </p>
          </div>

          <h3 className="mt-3 text-3xl font-bold text-gray-900">
            IST
          </h3>

          <p className="mt-2 text-sm text-blue-600">
            Asia / Kolkata
          </p>
        </div>


        <div className="cursor-pointer overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:border-yellow-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧾</span>

            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Default GST
            </p>
          </div>

          <h3 className="mt-3 text-3xl font-bold text-gray-900">
            5%
          </h3>

          <p className="mt-2 text-sm text-yellow-600">
            Applied to new bookings
          </p>
        </div>


        <div className="cursor-pointer overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:border-yellow-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔔</span>

            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Notifications
            </p>
          </div>

          <h3 className="mt-3 text-3xl font-bold text-green-600">
            Active
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Email, SMS & WhatsApp
          </p>
        </div>

      </div>

      {/* Company & Booking Configuration */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Company Profile */}

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

          <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
            <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
              Get Me Cab
            </p>

            <h2 className="mt-1 text-xl font-bold text-white">
              Company Profile
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Business identity and contact information
            </p>
          </div>

          <div className="space-y-4 p-6">

            <div className="rounded-2xl border border-dashed border-yellow-300 bg-yellow-50 p-5 text-center">

              <div className="mb-3 text-4xl">
                🏢
              </div>

              <p className="mb-3 text-sm font-medium text-gray-700">
                Upload Company Logo
              </p>

              <input
                type="file"
                accept="image/*"
                className="w-full rounded-lg border border-gray-200 bg-white p-2"
              />

            </div>


            <input
              type="text"
              defaultValue="Get Me Cab"
              placeholder="Company Name"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="email"
              defaultValue="support@getmecab.com"
              placeholder="Company Email"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="tel"
              defaultValue="+91 9876543210"
              placeholder="Support Number"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="text"
              placeholder="GST Number"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <textarea
              rows="4"
              defaultValue="Delhi, India"
              placeholder="Company Address"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

          </div>

        </div>

        {/* Booking Configuration */}

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

          <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
            <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
              Get Me Cab
            </p>

            <h2 className="mt-1 text-xl font-bold text-white">
              Booking Configuration
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Default booking and invoice settings
            </p>
          </div>

          <div className="space-y-4 p-6">

            <input
              type="text"
              placeholder="Invoice Prefix (GMC)"
              defaultValue="GMC"
              // className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Default GST"
              defaultValue="5"
              // className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Default TDS"
              defaultValue="1"
              // className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
            />

            <select className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none" >
              <option>Razorpay</option>
              <option>Cash</option>
              <option>Bank Transfer</option>
            </select>

            <select className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none">
              <option>INR</option>
              <option>USD</option>
            </select>

            <select className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none">
              <option>Asia/Kolkata</option>
              <option>UTC</option>
            </select>

          </div>

        </div>

      </div>

      {/* Notification Center */}

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-2xl">

        <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
          <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Get Me Cab
          </p>

          <h2 className="mt-1 text-xl font-bold text-white">
            Notification Center
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Configure communication and alert preferences
          </p>
        </div>

        <div className="grid gap-4 p-6 md:grid-cols-3">

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50">
            <div>
              <h3 className="font-semibold text-gray-900">
                Email Alerts
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Booking confirmations and updates
              </p>
            </div>

            <div className="relative h-7 w-12 rounded-full bg-green-500 transition-all duration-300">

              <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow">
              </div>

            </div>
          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50">
            <div>
              <h3 className="font-semibold text-gray-900">
                SMS Alerts
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Instant customer notifications
              </p>
            </div>

            <div className="relative h-7 w-12 rounded-full bg-green-500">

              <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow">
              </div>

            </div>

          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50">
            <div>
              <h3 className="font-semibold text-gray-900">
                WhatsApp Alerts
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Driver and customer communication
              </p>
            </div>

            <div className="relative h-7 w-12 rounded-full bg-green-500 transition-all duration-300">

              <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow">
              </div>

            </div>
          </label>

        </div>

      </div>

      {/* Booking Rules */}

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">

          <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Operations
          </p>

          <h2 className="mt-1 text-xl font-bold text-white">
            Booking Rules
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Configure default taxation and booking behaviour.
          </p>

        </div>

        <div className="p-6">

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="number"
              placeholder="Default GST %"
              defaultValue="5"
              // className="rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Default TDS %"
              defaultValue="1"
              // className="rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Default Driver Commission %"
              defaultValue="10"
              // className="rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Default Vendor Margin %"
              defaultValue="15"
              // className="rounded-xl border border-gray-300 px-4 py-3 focus:border-yellow-400 focus:outline-none"
              className="rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

          </div>

        </div>

      </div>


      {/* Security Settings */}

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-2xl">

        <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">

          <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Security
          </p>

          <h2 className="mt-1 text-xl font-bold text-white">
            Security Settings
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Manage passwords, authentication and session controls
          </p>

        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-2">

          <div className="space-y-4">

            <input
              type="password"
              placeholder="Current Password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
            />

          </div>

          <div className="space-y-4">

            <label className="flex items-center justify-between rounded-2xl border border-gray-100 bg-slate-50 p-4">

              <div>
                <h3 className="font-semibold text-gray-900">
                  Two Factor Authentication
                </h3>

                <p className="text-sm text-gray-500">
                  Extra layer of account security
                </p>
              </div>

              <div className="relative h-7 w-12 rounded-full bg-green-500">
                <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow"></div>
              </div>

            </label>

            <select className="w-full rounded-xl border border-gray-300 px-4 py-3 transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none">

              <option>Session Timeout - 15 Minutes</option>
              <option>Session Timeout - 30 Minutes</option>
              <option>Session Timeout - 60 Minutes</option>

            </select>

            <label className="flex items-center justify-between rounded-2xl border border-gray-100 bg-slate-50 p-4">

              <div>
                <h3 className="font-semibold text-gray-900">
                  Auto Logout
                </h3>

                <p className="text-sm text-gray-500">
                  Logout inactive users automatically
                </p>
              </div>

              <div className="relative h-7 w-12 rounded-full bg-green-500">
                <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow"></div>
              </div>

            </label>

          </div>

        </div>

      </div>

      <div className="grid gap-5 p-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-gray-500">Version</p>
          <h3 className="mt-1 font-bold text-gray-900">v1.0.0</h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-gray-500">Environment</p>
          <h3 className="mt-1 font-bold text-green-600">
            Production
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-gray-500">Database</p>
          <h3 className="mt-1 font-bold text-green-600">
            Connected
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-gray-500">Last Backup</p>
          <h3 className="mt-1 font-bold text-gray-900">
            Today
          </h3>
        </div>

      </div>

    

      {/* Save Settings */ }

  <div className="sticky bottom-4 z-20 mt-8">

    <div className="flex flex-col gap-4 rounded-3xl border border-gray-100 bg-white/95 backdrop-blur-md p-6 shadow-2xl lg:flex-row lg:items-center lg:justify-between">

      <div>

        <p className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-yellow-700">
  Configuration Status
</p>

<h3 className="mt-3 text-xl font-bold text-gray-900">
  Changes Ready To Apply
</h3>

<p className="mt-1 text-sm text-gray-500">
  Company, notifications, booking rules and security settings are ready to be saved.
</p>

      </div>

      <div className="flex gap-3">

        <button className="rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50 hover:shadow-lg">
          Reset
        </button>

        <button className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-3 font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl active:scale-95">
          Save Settings
        </button>

      </div>

    </div>

  </div>
      </div >
      );
}

export default Settings;