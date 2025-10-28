import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-background">
        <div className="bg-gradient-to-r from-primary/10 to-cyan-500/10 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="prose prose-blue max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-4">
                By accessing and using this website, you accept and agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Use of Service</h2>
              <p className="text-muted-foreground mb-4">
                You may use our service only for lawful purposes and in accordance with these Terms. You agree not to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Use the service in any way that violates any applicable law or regulation</li>
                <li>Engage in any conduct that restricts or inhibits anyone's use of the service</li>
                <li>Attempt to interfere with the proper working of the service</li>
                <li>Use any automated system to access the service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Account Registration</h2>
              <p className="text-muted-foreground mb-4">
                To use certain features of our service, you must register for an account. You are responsible 
                for maintaining the confidentiality of your account and password. You agree to accept 
                responsibility for all activities that occur under your account.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Products and Pricing</h2>
              <p className="text-muted-foreground mb-4">
                All products are subject to availability. Prices are subject to change without notice. 
                We reserve the right to limit quantities and refuse service to anyone. Product descriptions 
                are provided by manufacturers and may not be completely accurate.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Payment and Billing</h2>
              <p className="text-muted-foreground mb-4">
                Payment must be made in full before products are shipped. We accept major credit cards and 
                other payment methods as indicated on our website. All prices are in USD unless otherwise stated.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Shipping and Delivery</h2>
              <p className="text-muted-foreground mb-4">
                Shipping costs and delivery times vary by location and are calculated at checkout. We are 
                not responsible for delays caused by customs or shipping carriers. Risk of loss passes to 
                you upon delivery to the carrier.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Returns and Refunds</h2>
              <p className="text-muted-foreground mb-4">
                You may return most items within 30 days of delivery for a full refund. Items must be 
                unused and in original packaging. Return shipping costs are the responsibility of the customer 
                unless the item is defective or we made an error.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Intellectual Property</h2>
              <p className="text-muted-foreground mb-4">
                All content on this website, including text, graphics, logos, and images, is the property 
                of Dokodemo World or its content suppliers and is protected by copyright laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-4">
                To the fullest extent permitted by law, Dokodemo World shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising out of your use of the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to modify these terms at any time. Changes will be effective immediately 
                upon posting to the website. Your continued use of the service constitutes acceptance of the 
                modified terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-muted-foreground mt-2">
                Email: legal@dokodemo.world<br />
                Phone: +1 (555) 123-4567<br />
                Address: 123 Commerce Street, Tokyo, Japan
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
