<center> <b>MongoDB Element & Type Practice</b></center>

<hr>

## 1) Find customers that have a newsletter field at all.

db.customers.find({
  newsletter :
  {
    $exists : true 
  }
});

<hr>

## 2) Find customers that have no newsletter field.

db.customers.find({
  newsletter :
  {
    $exists : false
  }
});

<hr>

## 3) Find orders that used a coupon (the coupon field is present).

db.customers.find({
  newsletter :
  {
    $exists : false
  }
});

<hr>

## 4) Find orders where coupon is a string. Return _id and coupon only.

db.orders.find({
  coupon :
  {
    $exists : true,
    $type : 'string'
  }
},
{
  _id : true,
  coupon : true
});

<hr>

## 5) Find customers whose newsletter is a boolean value.

db.customers.find({
  newsletter :
  {
    $exists : true,
    $type : 'bool'
  }
});

<hr>

## 6) Find movies where genres is stored as an array.

db.movies.find({
  genres : {
    $exists : true,
    $type : 'array'
  }
});

<hr>

## 7) Find customers who are NOT subscribed to the newsletter – counting a missing newsletter field as not subscribed.

db.customers.find({
  newsletter :
  {
    $ne : true
  },
});

<hr>

## 8) Confirm every restaurant has a street: find restaurants where address.street does NOT exist.

db.restaurants.find({
  'address.street' :
  {
    $exists : false
  }
});

<hr>