import { useParams, NavLink } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiUser,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiArrowRight,
} from "react-icons/fi";
import children from "../assets/Images/children.jpg"
import youth from "../assets/Images/youth.jpg";
import men from "../assets/Images/men.jpg";
import women from "../assets/Images/women.jpg";
import prayer from "../assets/Images/prayer.jpg";
import drama from "../assets/Images/drama.jpg";
import outreach from "../assets/Images/outreach.jpg";

const ministries = {
  children: {
    title: "Children's Ministry",
    hero: children,

    description:
      "Our Children's Ministry exists to help every child know Jesus, grow in God's Word and build a strong foundation of faith through Bible teaching, worship, prayer and exciting activities.",

    leader: "Pastor John Doe",

    email: "children@rccgdivineassembly.org",

    phone: "+234 800 000 0000",

    meeting: "Every Sunday",

    time: "9:00 AM",

    location: "Children Auditorium",

    events: [
      "Children's Bible Quiz",
      "Vacation Bible School",
      "Children's Praise Sunday",
    ],
  },

  youth: {
    title: "Youth Ministry",

    hero: youth,

    description:
      "Empowering teenagers and young adults to become passionate followers of Jesus through discipleship, worship and leadership development.",

    leader: "Pastor Jane Doe",

    email: "youth@rccgdivineassembly.org",

    phone: "+234 800 111 1111",

    meeting: "Every Sunday",

    time: "11:30 AM",

    location: "Youth Hall",

    events: [
      "Youth Conference",
      "Praise Night",
      "Leadership Summit",
    ],
  },

  men: {
    title: "Men's Ministry",

    hero: men,

    description:
      "Building godly men who lead their families, church and society with integrity.",

    leader: "Bro. Michael",

    email: "men@rccgdivineassembly.org",

    phone: "+234 800 222 2222",

    meeting: "First Saturday",

    time: "8:00 AM",

    location: "Church Auditorium",

    events: [
      "Men's Retreat",
      "Breakfast Fellowship",
    ],
  },

  women: {
    title: "Women's Ministry",

    hero: women,

    description:
      "Helping women grow spiritually while building healthy families and impacting society.",

    leader: "Pastor Mrs. Grace",

    email: "women@rccgdivineassembly.org",

    phone: "+234 800 333 3333",

    meeting: "Second Saturday",

    time: "10:00 AM",

    location: "Church Hall",

    events: [
      "Women's Conference",
      "Prayer Breakfast",
    ],
  },

  prayer: {
    title: "Prayer Ministry",

    hero: prayer,

    description:
      "A ministry committed to standing in the gap through prayer and intercession.",

    leader: "Prayer Coordinator",

    email: "prayer@rccgdivineassembly.org",

    phone: "+234 800 444 4444",

    meeting: "Every Friday",

    time: "6:00 PM",

    location: "Prayer Hall",

    events: [
      "Night Vigil",
      "Prayer Retreat",
    ],
  },

  drama: {
    title: "Drama Ministry",

    hero: drama,

    description:
      "Using drama and creative arts to communicate the Gospel of Jesus Christ.",

    leader: "Nyelly O Guzo ",

    email: "nwosumick@gmail.com",

    phone: "+234 7036916817",

    meeting: "Every Saturday",

    time: "4:00 PM",

    location: "Drama Room",

    events: [
      "Easter Production",
      "Christmas Drama",
    ],
  },

  outreach: {
    title: "Outreach Ministry",

    hero: outreach,

    description:
      "Taking the Gospel beyond the church walls through evangelism and community outreach.",

    leader: "Evangelism Coordinator",

    email: "outreach@rccgdivineassembly.org",

    phone: "+234 800 666 6666",

    meeting: "Last Saturday",

    time: "9:00 AM",

    location: "Church Front",

    events: [
      "Community Evangelism",
      "Hospital Outreach",
    ],
  },
};

const MinistryDetails = () => {
  const { slug } = useParams();

  const ministry = ministries[slug];

  if (!ministry) {
    return (
      <div className="py-40 text-center text-3xl">
        Ministry Not Found
      </div>
    );
  }

  return (
    <section className="bg-white">

      {/* Hero */}

      <div
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${ministry.hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex h-full items-center justify-center">

          <h1 className="font-didot text-center text-5xl text-white md:text-6xl">

            {ministry.title}

          </h1>

        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-14 lg:grid-cols-2">

          {/* Left */}

          <div>

            <p className="font-inter uppercase tracking-[0.35em] text-[#D4AF37]">

              About This Ministry

            </p>

            <h2 className="mt-4 font-didot text-5xl">

              Serving God Together

            </h2>

            <p className="mt-8 leading-8 text-gray-600">

              {ministry.description}

            </p>

          </div>

          {/* Right */}

          <div className="rounded-3xl border p-10 shadow-xl">

            <div className="space-y-8">

              <div className="flex items-center gap-4">
                <FiUser />
                <div>
                  <p className="text-sm text-gray-500">
                    Head of Ministry
                  </p>

                  <h3 className="font-semibold">

                    {ministry.leader}

                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiMail />
                <div>
                  <p className="text-sm text-gray-500">
                    Ministry Email
                  </p>

                 <a
                    href={`mailto:${ministry.email}?subject=Enquiry about ${ministry.title}`}
                   className="font-semibold text-blue-600 hover:underline"
                 >
                        {ministry.email}
                 </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiPhone />
                <div>
                  <p className="text-sm text-gray-500">
                    Phone Number
                  </p>

                  <h3>{ministry.phone}</h3>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiCalendar />
                <div>
                  <p className="text-sm text-gray-500">
                    Meeting Day
                  </p>

                  <h3>{ministry.meeting}</h3>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiClock />
                <div>
                  <p className="text-sm text-gray-500">
                    Meeting Time
                  </p>

                  <h3>{ministry.time}</h3>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiMapPin />
                <div>
                  <p className="text-sm text-gray-500">
                    Location
                  </p>

                  <h3>{ministry.location}</h3>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Upcoming Events */}

        <div className="mt-24">

          <h2 className="font-didot text-4xl">

            Upcoming Events

          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {ministry.events.map((event) => (

              <div
                key={event}
                className="rounded-3xl border p-8"
              >

                <h3 className="font-semibold">

                  {event}

                </h3>

              </div>

            ))}

          </div>

        </div>

        {/* Contact Button */}

        <div className="mt-20 text-center">

          <a
            href={`mailto:${ministry.email}?subject=Enquiry about ${ministry.title}`}
            className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-10 py-5 font-semibold text-[#06111F] transition hover:scale-105"
          >
            Contact This Ministry

            <FiArrowRight />

          </a>

        </div>

      </div>

    </section>
  );
};

export default MinistryDetails;