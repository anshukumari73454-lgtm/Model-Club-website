import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { activities } from "../../data/activities";
import "./WhatWeDo.css";

function WhatWeDo() {
  return (
    <section id="what-we-do" className="section">
      <div className="container">
        <SectionTitle
          label="Our Focus"
          title="What We Do"
          subtitle="Five areas where the club helps every member grow."
        />

        <div className="what-we-do__grid">
          {activities.map((activity) => (
            <Card key={activity.id} icon={activity.icon} title={activity.title}>
              {activity.description}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;