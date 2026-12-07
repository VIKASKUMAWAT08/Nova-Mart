import {
  Truck,
  ShieldCheck,
  BadgeCheck,
  Headset,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "Fast Delivery",
    description:
      "Get your orders delivered to your doorstep with care and convenience.",
    icon: Truck,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 2,
    title: "Secure Payments",
    description:
      "Enjoy a safer checkout experience with secure payment options.",
    icon: ShieldCheck,
    color: "bg-green-50 text-green-600",
  },
  {
    id: 3,
    title: "Quality Products",
    description:
      "Discover carefully selected products for your everyday needs.",
    icon: BadgeCheck,
    color: "bg-purple-50 text-purple-600",
  },
  {
    id: 4,
    title: "Customer Support",
    description:
      "Get help when you need it with our customer support experience.",
    icon: Headset,
    color: "bg-orange-50 text-orange-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-20">
      {" "}
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            The Nova-Mart Advantage
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Why Shop With Us?
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            We want to make your shopping experience simple, convenient, and
            enjoyable at every step.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-gray-200/50"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  <span>Nova-Mart Experience</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
