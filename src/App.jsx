import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A passionate React developer.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Engineer",
      },
      show: false,
      timeInterval: 0,
    };

    this.intervalId = null;
  }

  componentDidMount() {
    // Update time interval every second
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeInterval: prevState.timeInterval + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    const { person, show, timeInterval } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>Profile App</h1>

        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        <p>Component mounted since: {timeInterval} seconds</p>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <img src={person.imgSrc} alt="profile" />
            <h2>{person.fullName}</h2>
            <p><strong>Bio:</strong> {person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;