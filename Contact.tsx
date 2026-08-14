import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const CONTACT_EMAIL = 'amanouz.info@gmail.com';
const FORMSUBMIT_ACTION = `https://formsubmit.co/${CONTACT_EMAIL}`;

const Contact = () => {
  return (
    <div className="pt-24">
      <section className="bg-stone-50 py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Contact</span>
            <h1 className="font-display text-4xl md:text-5xl text-primary mt-4 mb-6">
              Parlons ensemble
            </h1>
            <div className="divider-gold w-24 mx-auto mb-6" />
            <p className="text-muted-foreground">
              Notre équipe est à votre écoute pour vous accompagner dans votre projet immobilier.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Coordonnées */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg border border-border/50"
              >
                <Phone className="h-5 w-5 text-gold mb-3" />
                <h3 className="font-display text-lg text-primary mb-1">Téléphone</h3>
                <div className="flex flex-col gap-1">
                  <a href="tel:+212601951677" className="text-sm text-muted-foreground hover:text-gold">
                    +212 601-951677
                  </a>
                  <a href="tel:+212672771952" className="text-sm text-muted-foreground hover:text-gold">
                    +212 672-771952
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 rounded-lg border border-border/50"
              >
                <MessageCircle className="h-5 w-5 text-gold mb-3" />
                <h3 className="font-display text-lg text-primary mb-1">WhatsApp</h3>
                <a
                  href="https://wa.me/212672771952"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-gold"
                >
                  +212 672-771952
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-lg border border-border/50"
              >
                <Mail className="h-5 w-5 text-gold mb-3" />
                <h3 className="font-display text-lg text-primary mb-1">Email</h3>
                <a href="mailto:amanouz.info@gmail.com" className="text-sm text-muted-foreground hover:text-gold">
                  amanouz.info@gmail.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white p-6 rounded-lg border border-border/50"
              >
                <MapPin className="h-5 w-5 text-gold mb-3" />
                <h3 className="font-display text-lg text-primary mb-1">Adresse</h3>
                <p className="text-sm text-muted-foreground">
                  Avenue Mohammed V<br />40000 Marrakech, Maroc
                </p>
              </motion.div>
            </div>

            {/* Formulaire + Map */}
            <div className="lg:col-span-3 space-y-8">
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                action={FORMSUBMIT_ACTION}
                method="POST"
                className="bg-white p-8 rounded-lg border border-border/50 shadow-sm"
              >
                <input type="hidden" name="_subject" value="Nouveau message depuis le site Amanouz" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <h2 className="font-display text-2xl text-primary mb-6">Envoyer un message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input
                      id="name"
                      name="Nom complet"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="Email"
                      type="email"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2 mb-5">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    name="Telephone"
                    type="tel"
                  />
                </div>
                <div className="space-y-2 mb-6">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="Message"
                    required
                    rows={5}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full md:w-auto">
                  <Send className="h-4 w-4 mr-2" /> Envoyer le message
                </Button>
              </motion.form>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="aspect-[16/9] rounded-lg overflow-hidden border border-border/50"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.4875587893!2d-7.997!3d31.6295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM3JzQ2LjIiTiA3wrA1OSc0OS4yIlc!5e0!3m2!1sfr!2sma!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation Amanouz"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
