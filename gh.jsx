import React from "react";

class ClassFoodCard extends React.Component {
  componentDidMount() {
    console.log("Mounted");
  }

  componentWillUnmount() {
    console.log("Unmounted");
  }

  render() {
    return <div>{this.props.name}</div>;
  }
}

export default ClassFoodCard;