const FounderProfile = () => (
  <section className="border-y border-border bg-muted/20 py-12">
    <div className="container mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:flex-row sm:text-left">
      <img
        src="https://avatars.githubusercontent.com/u/225719251?v=4"
        alt="OKOH Great"
        className="h-24 w-24 rounded-full border-4 border-background object-cover shadow-lg"
        loading="lazy"
      />
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Founder profile</p>
        <h2 className="text-2xl font-bold text-foreground">OKOH Great</h2>
        <p className="text-sm text-muted-foreground">Full-stack developer · AI website designer · Data analyst · Digital marketer</p>
        <a href="mailto:greatmediaenterprise@gmail.com" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          greatmediaenterprise@gmail.com
        </a>
      </div>
    </div>
  </section>
);

export default FounderProfile;
