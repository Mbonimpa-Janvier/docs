import { useState } from 'react';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation Data:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: '',
      });
    }, 3000);
  };

  return (
    <section id="reservation" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-subtitle">Reservation</p>
          <h2 className="section-title">Book Your Table</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Reserve your table now and enjoy an unforgettable dining experience. We're
            here to make your visit special.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Reservation Form */}
          <div className="card p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Reservation Confirmed!
                </h3>
                <p className="text-gray-600">
                  Thank you for your reservation. We've sent a confirmation to your
                  email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Guests *
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Any dietary restrictions or special occasions?"
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary">
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">📍</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Location</h4>
                  <p className="text-gray-600">
                    123 Culinary Street
                    <br />
                    Downtown, NY 10001
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">🕒</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Opening Hours</h4>
                  <p className="text-gray-600">
                    Monday - Friday: 11:00 AM - 11:00 PM
                    <br />
                    Saturday - Sunday: 10:00 AM - 12:00 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">📞</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Contact</h4>
                  <p className="text-gray-600">
                    Phone: +1 (555) 123-4567
                    <br />
                    Email: info@delicious.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border-2 border-primary rounded-xl p-6">
              <h4 className="font-bold text-lg mb-2 text-primary">
                💡 Reservation Tips
              </h4>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Book at least 24 hours in advance</li>
                <li>• Parties of 8+ require special arrangements</li>
                <li>• Cancellations must be made 6 hours prior</li>
                <li>• Dress code: Smart casual</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
